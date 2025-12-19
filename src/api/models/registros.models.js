import connection from "../database/db.js";

/* =========================
   ESTADÍSTICAS GENERALES
========================= */

export const getEstadisticas = async () => {
    const [[productosActivos]] = await connection.query(
        "SELECT COUNT(*) AS productos_activos FROM productos WHERE activo = 1"
    );

    const [[totalVentas]] = await connection.query(
        "SELECT COUNT(*) AS total_ventas FROM ventas"
    );

    const [[ingresos]] = await connection.query(
        "SELECT SUM(total) AS ingresos_totales FROM ventas"
    );

    const [[precioPromedio]] = await connection.query(
        "SELECT AVG(precio) AS precio_promedio FROM productos WHERE activo = 1"
    );

    const [[encuestas]] = await connection.query(
        "SELECT COUNT(*) AS total_encuestas, AVG(puntaje) AS puntuacion_promedio FROM encuestas"
    );

    return {
        productos_activos: productosActivos.productos_activos,
        total_ventas: totalVentas.total_ventas,
        ingresos_totales: ingresos.ingresos_totales,
        precio_promedio: precioPromedio.precio_promedio,
        total_encuestas: encuestas.total_encuestas,
        puntuacion_promedio: encuestas.puntuacion_promedio
    };
};

/* =========================
   TOP 10 PRODUCTOS
========================= */

export const getTopProductos = async () => {
    const [rows] = await connection.query(`
        SELECT 
            p.nombre,
            p.categoria,
            p.precio,
            COUNT(vp.producto_id) AS veces_vendido,
            SUM(vp.cantidad) AS cantidad_total
        FROM venta_productos vp
        JOIN productos p ON p.id = vp.producto_id
        GROUP BY p.id
        ORDER BY cantidad_total DESC
        LIMIT 10
    `);
    return rows;
};

/* =========================
   TOP 10 VENTAS MÁS CARAS
========================= */

export const getTopVentas = async () => {
    const [rows] = await connection.query(`
        SELECT 
            nombre_usuario AS cliente,
            total,
            (
                SELECT SUM(cantidad) 
                FROM venta_productos vp 
                WHERE vp.venta_id = v.id
            ) AS cantidad_items,
            fecha
        FROM ventas v
        ORDER BY total DESC
        LIMIT 10
    `);
    return rows;
};

/* =========================
   LOGS ADMIN
========================= */

export const getAdminLogs = async () => {
    const [rows] = await connection.query(`
        SELECT id, admin_usuario AS usuario, 'LOGIN' AS accion, fecha
        FROM logs_admin
        ORDER BY fecha DESC
        LIMIT 20
    `);
    return rows;
};
