import connection from "../database/db.js";  //Trae la conexión a la base de datos para poder hacer consultas.

// Seleccionar todos los productos
const selectAllProducts = async () => { //Exporta una arrow function llamada selectAllProducts que se encargará de obtener todos los productos de la base de datos
    const sql = "SELECT * FROM productos WHERE activo = 1";
    try {
        return await connection.query(sql);
    } catch (err) {
        console.error("Error en selectAllProducts:", err && err.code ? { code: err.code, message: err.message } : err);
        return [ [] ]; // devolver formato esperado: [rows]
    }

}

// Seleccionar producto por id
const selectProductWhereId = async (id) => {
    const sql = `SELECT * FROM productos where id = ?`;
    try {
        return await connection.query(sql, [id]);
    } catch (err) {
        console.error("Error en selectProductWhereId:", err && err.code ? { code: err.code, message: err.message } : err);
        return [ [] ];
    }
}

export const insertProduct = (nombre, precio, categoria, img) =>{
    const sql = "INSERT INTO productos (nombre, precio, categoria, img) VALUES (?, ?, ?, ?)";
    return connection.query(sql,[nombre, precio, categoria, img]);
}

export const deleteProductById = (id) =>{
    const sql = "UPDATE productos SET activo = 0 WHERE id = ?";
    return connection.query(sql,[id]);
}

export const updateProduct = (nombre, img, precio, categoria, activo, id) =>{
    const sql = "UPDATE productos SET nombre = ?, img = ?, precio = ?, categoria = ?, activo = ? WHERE id = ?";
    const params = [nombre, img, precio, categoria, activo, id];
    return connection.query(sql, params);
}

export default {
    selectAllProducts,
    selectProductWhereId,
    insertProduct,
    deleteProductById,
    updateProduct
}

//todas las funciones que interactuan con la base de datos relacionadas con los productos
//toas las funciones retornan una promesa que se resuelve con el resultado de la consulta a la base de datos
//todas las funciones retornan el resultado de connection.query que es una promesa = [rowss]

