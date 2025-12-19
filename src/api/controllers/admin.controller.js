import {
    getEstadisticas,
    getTopProductos,
    getTopVentas,
    getAdminLogs
} from "../models/registros.models.js";

export const renderRegistros = async (req, res) => {
    try {
        const estadisticas = await getEstadisticas();
        const topProductos = await getTopProductos();
        const topVentas = await getTopVentas();
        const adminLogs = await getAdminLogs();

        res.render("registros", {
            title: "Registros Admin",
            about: "Panel de estadísticas",
            // Siempre aseguramos que exista un objeto estadisticas
            estadisticas: estadisticas || {
                productos_activos: 0,
                total_ventas: 0,
                ingresos_totales: 0,
                precio_promedio: 0,
                total_encuestas: 0,
                puntuacion_promedio: 0
            },
            // Arrays seguros para evitar undefined
            topProductos: topProductos || [],
            topVentas: topVentas || [],
            adminLogs: adminLogs || []
        });

    } catch (error) {
        console.error("Error al renderizar registros:", error);
        // No intentamos renderizar una vista inexistente
        res.status(500).send("Error interno del servidor");
    }
};
