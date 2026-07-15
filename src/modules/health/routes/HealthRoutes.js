/**
 * @fileoverview Rotas do módulo Saúde.
 */

import { Router } from "express";
import { HealthController } from "../controller/HealthController.js";

const router = Router();
const controller = new HealthController();

/**
 * @openapi
 * /saúde:
 *   get:
 *     summary: Verificação de Saúde
 *     description: Verifica se a API está saudável
 *     tags:
 *       - Saúde
 *     responses:
 *       200:
 *         description: API está saudável
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     status:
 *                       type: string
 *                     timestamp:
 *                       type: string
 *                     uptime:
 *                       type: string
 *                     version:
 *                       type: string
 *                     environment:
 *                       type: string
 *                 timestamp:
 *                   type: string
 */
router.get("/", controller.check);

export default router;
