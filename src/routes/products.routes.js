import express from "express";
import { getProducts, getProductById } from "../controllers/products.controller.js";

const router = express.Router();

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Obtener productos
 */
router.get("/products", getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Obtener producto por ID
 */
router.get("/products/:id", getProductById);

export default router;
