import { Router } from "express";
import { getEstadisticas } from "../controllers/admin.controller.js";

const router = Router();

// GET /api/admin/estadisticas - Obtener todas las estadísticas
router.get("/estadisticas", getEstadisticas);

export default router;
