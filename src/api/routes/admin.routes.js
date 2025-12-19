import { Router } from "express";
import { renderRegistros } from "../controllers/admin.controller.js";

const router = Router();

// Vista de registros admin
router.get("/registros", renderRegistros);

export default router;
