import ProductModels from "../models/product.models.js";
import pool from "../database/db.js";

export const productsView = async (req, res) => {
    try {
        const [rows] = await ProductModels.selectAllProducts();
        res.render("index",{
        title:"Dashboard",
        about:"Productos",
        productos: rows
    });
    } catch (error) {
        console.error(error)
    }
}

export const productById = (req, res) => {
    res.render("consultar",{
        title: "Consultar", 
        about: "Consultar producto por id:" 
    });
};

// Vista para crear productos
export const createProduct = async (req, res) => {
    try {
        // lo comento para mas comentario await ProductModels.insertProduct(); 
        res.render("crear",{
            title: "Crear",
            about: "Crear producto"
        });
    } catch (error) {
        console.error(error);
    }  
};

// Vista para modificar productos
export const modifyProduct = (req, res) => {
    res.render("modificar",{
        title: "Modificar",
        about: "Modificar producto"
    });
};

// Vista para borrar productos
export const deleteProduct = (req, res) => {
    res.render("eliminar",{
        title: "Eliminar",
        about: "Eliminar producto" 
    });
};

// Vista para registros admin
export const registrosView = async (req, res) => {
    try {
        // Top 10 productos más vendidos
        const queryTopProductos = `
            SELECT 
                p.id,
                p.nombre,
                p.categoria,
                p.precio,
                COUNT(vp.producto_id) as veces_vendido,
                SUM(v.cantidad) as cantidad_total
            FROM productos p
            LEFT JOIN venta_productos vp ON p.id = vp.producto_id
            WHERE p.activo = 1
            GROUP BY p.id, p.nombre, p.categoria, p.precio
            ORDER BY cantidad_total DESC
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

        res.render("registros", {
            title: "Registros Admin",
            about: "Panel de estadísticas",
            topProductos: topProductos || [],
            topVentas: topVentas || [],
            adminLogs: adminLogs || [],
            estadisticas: (estadisticasRows && estadisticasRows[0]) || {
                productos_activos: 0,
                total_ventas: 0,
                ingresos_totales: 0,
                precio_promedio: 0,
                total_encuestas: 0,
                puntuacion_promedio: 0
            }
        });
    } catch (error) {
        console.error("Error al cargar registros:", error);
        res.status(500).send("error", {
            message: "Error al cargar los registros"
        });
    }
};
