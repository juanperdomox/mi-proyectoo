import express from "express";
import { login } from "../controllers/auth.controller.js";

const router = express.Router();

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Login de usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             email: admin@test.com
 *             password: 123456
 *     responses:
 *       200:
 *         description: Token generado
 */
router.post("/login", login);

export default router;
