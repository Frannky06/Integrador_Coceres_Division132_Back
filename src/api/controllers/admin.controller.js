import pool from "../database/db.js";

// Obtener todas las estadísticas para el dashboard
export const getEstadisticas = async (req, res) => {
  try {
    // Top 10 productos más vendidos
    const queryTopProductos = `
      SELECT 
        p.id,
        p.nombre,
        p.categoria,
        p.precio,
        COUNT(v.producto_id) as veces_vendido,
        SUM(v.cantidad) as cantidad_total
      FROM productos p
      LEFT JOIN ventas v ON p.id = v.producto_id
      WHERE p.activo = 1
      GROUP BY p.id, p.nombre, p.categoria, p.precio
      ORDER BY veces_vendido DESC
      LIMIT 10
    `;

    // Top 10 ventas más caras
    const queryTopVentas = `
      SELECT 
        id,
        cliente,
        total,
        cantidad_items,
        fecha
      FROM ventas
      ORDER BY total DESC
      LIMIT 10
    `;

    // Logs de acceso admin
    const queryAdminLogs = `
      SELECT 
        id,
        usuario,
        accion,
        fecha
      FROM admin_logs
      ORDER BY fecha DESC
      LIMIT 20
    `;

    // Estadísticas generales
    const queryEstadisticas = `
      SELECT 
        (SELECT COUNT(*) FROM productos WHERE activo = 1) as productos_activos,
        (SELECT COUNT(*) FROM ventas) as total_ventas,
        (SELECT SUM(total) FROM ventas) as ingresos_totales,
        (SELECT AVG(precio) FROM productos WHERE activo = 1) as precio_promedio,
        (SELECT COUNT(*) FROM encuestas) as total_encuestas,
        (SELECT AVG(puntuacion) FROM encuestas) as puntuacion_promedio
      FROM DUAL
    `;

    // Ejecutar todas las queries
    const [topProductos] = await pool.execute(queryTopProductos);
    const [topVentas] = await pool.execute(queryTopVentas);
    const [adminLogs] = await pool.execute(queryAdminLogs);
    const [estadisticas] = await pool.execute(queryEstadisticas);

    return res.status(200).json({
      message: "Estadísticas obtenidas correctamente",
      payload: {
        topProductos: topProductos || [],
        topVentas: topVentas || [],
        adminLogs: adminLogs || [],
        estadisticas: estadisticas[0] || {},
      },
    });
  } catch (error) {
    console.error("Error al obtener estadísticas:", error);
    return res.status(500).json({
      message: "Error al obtener las estadísticas",
      error: error.message,
      payload: null,
    });
  }
};
