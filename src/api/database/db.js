// Importamos el modulo que instalamos previamente para conectarnos a la BBDD mysql
import mysql from "mysql2/promise";

// Importamos el archivo de environments
import environments from "../config/environments.js";

const { database } /*<--desestructuración*/ = environments;


const connection = mysql.createPool({ /*creamos un objeto que representa la conexión a tu base de datos & createPool() crea un pool de conexiones*/
    host: database.host,
    database: database.name,
    user: database.user,
    password: database.password
});

export default connection; //Quiero exportar esta sola cosa (la conexión) como la exportación principal del archivo