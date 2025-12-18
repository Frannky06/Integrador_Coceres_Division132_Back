/* Que son los middlewares?

- Los middlewares son basicamente funciones que se ejecutan entre la peticion req y la respuesta res

- La idea de los middlewares es no repetir instrucciones por cada endpoint

- Estos son middlewares de aplicacion -> se aplican a todas las peticiones
*/

import pool from "../database/db.js";

// Middleware de aplicacion -> Se aplica a todas las peticiones y respuestas
// Middleware (de aplicacion) logger -> Vamos a registrar por consola cada peticion que se produjo
export const loggerUrl = (req, res, next) => {
    console.log(`[${new Date().toLocaleString()}]  ${req.method}  ${req.url}`);
    // Si no llamamos a next, la conexion se queda trabada aca, next permite continuar procesando la operacion
    next(); 
}

// Middlewares de ruta -> se aplican a ciertas url
// Middleware (de ruta) validador de Id
export const validateId = (req, res, next) => {
    const { id } = req.params;

    // Validamos que el id no sea un numero (la consulta podria fallar o generar un error en la BBDD)
    if(!id || isNaN(Number(id))) {
        return res.status(400).json({
            message: "El id del producto debe ser un numero valido"
        })
    };

    // Convertimos el parametro id a un numero entero (porque la url viene como string)
    req.id = parseInt(id, 10);

    console.log("Id validado: ", req.id);

    next();
}

// Middleware para registrar acceso a rutas admin
export const logAdminAccess = async (req, res, next) => {
    try {
        const usuario = req.query.usuario || "administrador";
        const accion = "login";
        
        const query = `
            INSERT INTO admin_logs (usuario, accion, fecha)
            VALUES (?, ?, NOW())
        `;
        
        await pool.execute(query, [usuario, accion]);
        next();
    } catch (error) {
        console.error("Error al registrar acceso admin:", error);
        next(); // Continuar aunque falle el logging
    }
}
