//logica para trabajar con archivos y rutas de proyecto

//importaciones necesarias para manejar rutas en ES modules
import { fileURLToPath } from "url";  //convierte URL de archivo file:// a ruta de sistema de archivos  
import {dirname, join} from "path"; //proporciona utilidades para trabajar con rutas de archivos y directorios

//obtener la ruta del archivo actual
const __filename = fileURLToPath(import.meta.url); //convierte la URL del módulo actual a una ruta de archivo
const __dirname = join(dirname(__filename), "../../../"); 

export {
    __dirname,
    join
}