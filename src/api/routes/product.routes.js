import { Router } from "express";
import { validateId } from "../middlewares/middlewares.js";
import {getAllproducts, getProductsById, postProduct, modifyProduct, deleteProduct} from  "../controllers/product.controller.js";
const router =  Router();

router.get('/', getAllproducts);
router.get('/:id',validateId, getProductsById);
router.post('/', postProduct);
	router.put('/', modifyProduct);
	router.put('/:id', validateId, deleteProduct); // baja logica
	router.delete('/:id', validateId, deleteProduct); // baja logica via DELETE

export default router;