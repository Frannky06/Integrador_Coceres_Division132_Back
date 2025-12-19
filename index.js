import express from "express";
import cors from "cors";
import { loggerUrl } from "./src/api/middlewares/middlewares.js";
import upload from "./src/api/middlewares/multer.config.js";
const app = express();
import environments from "./src/api/config/environments.js";
import { productRoutes, viewRoutes, ticketRoutes, encuestaRoutes, adminRoutes } from "./src/api/routes/index.js";
import { __dirname, join } from "./src/api/utils/index.js";

const PORT = environments.PORT;

//MIDDLEWARES
app.use(cors());
app.use(express.json()); // ESTO PARSEA EL JSON Q ME ENVIA el cliente
app.use(loggerUrl);
app.use(express.static(join(__dirname, "src/public"))); //carpeta publica para archivos estaticos
// app.use(express.static("/src/public")); 

// Configuramos EJS como motor de plantillas
app.set("view engine", "ejs");
app.set("views", join(__dirname, "src/views")); // Nuestras vistas se serviran desde la carpeta viwews
app.use(express.urlencoded({ extended: true }));
//RUTAS
app.use("/api/productos", productRoutes);
app.use("/api/ticket", ticketRoutes);
app.use("/api/encuestas", encuestaRoutes);
app.use("/api/admin", adminRoutes);
app.use("/", viewRoutes);

//INICIAR SERVIDOR
app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
});