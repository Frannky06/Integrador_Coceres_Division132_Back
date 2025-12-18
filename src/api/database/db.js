// Importamos el modulo que instalamos previamente para conectarnos a la BBDD mysql
import mysql from "mysql2/promise";
import environments from "../config/environments.js";

const { database } = environments;

const pool = mysql.createPool({
    host: database.host,
    database: database.name,
    user: database.user,
    password: database.password,
    port: database.port ? Number(database.port) : 3306
});

// Verificación inicial de la conexión para dar un error más claro en los logs
(async () => {
    try {
        console.log("Intentando conexión a MySQL:", { host: database.host, port: database.port ? Number(database.port) : 3306, database: database.name, user: database.user ? '***' : undefined });
        const conn = await pool.getConnection();
        await conn.ping();
        conn.release();
        console.log("MySQL reachable: conexión exitosa.");
    } catch (err) {
        console.error("MySQL connection error:", err && err.code ? { code: err.code, message: err.message } : err);
    }
})();

export default pool;