import { Router } from "express";
import { productsView, productById, createProduct, modifyProduct, deleteProduct, registrosView } from "../controllers/view.controllers.js"; 
import { logAdminAccess } from "../middlewares/middlewares.js";


const router = Router();

router.get("/", productsView);
router.get("/consultar", productById);
router.get("/crear", createProduct);
router.get("/modificar", modifyProduct);
router.get("/eliminar", deleteProduct);
router.get("/registros", logAdminAccess, registrosView);


export default router;