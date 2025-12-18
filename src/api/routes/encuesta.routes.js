import { Router } from "express";
import upload from "../middlewares/multer.config.js";
import { postEncuesta, getAllEncuestas, exportEncuestasExcel } from "../controllers/encuesta.controller.js";

const router = Router();

// POST /api/encuestas - Guardar nueva encuesta con archivo
router.post("/", upload.single("imagen"), postEncuesta);

// GET /api/encuestas - Obtener todas las encuestas (para Excel export)
router.get("/", getAllEncuestas);

// GET /api/encuestas/excel - Exportar encuestas a Excel
router.get("/excel", exportEncuestasExcel);

export default router;
