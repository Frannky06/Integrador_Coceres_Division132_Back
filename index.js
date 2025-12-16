import express from "express";
import cors from "cors";
import { loggerUrl } from "./src/api/middlewares/middlewares.js";
const app = express();
import environments from "./src/api/config/environments.js";
import { productRoutes, viewRoutes } from "./src/api/routes/index.js";
import { __dirname, join } from "./src/api/utils/index.js";

const PORT = environments.PORT;

//MIDDLEWARES
app.use(cors());
app.use(express.json()); // ESTO PARSEA EL JSON Q ME ENVIA el cliente
app.use(loggerUrl);
app.use(express.static(join(__dirname, "src/public"))); //carpeta publica para archivos estaticos
app.use(express.static("/src/public")); 

// Configuramos EJS como motor de plantillas
app.set("view engine", "ejs");
app.set("views", join(__dirname, "src/views")); // Nuestras vistas se serviran desde la carpeta viwews

//RUTAS
app.use("/api/productos", productRoutes);
app.use("/", viewRoutes);

//INICIAR SERVIDOR
app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
});