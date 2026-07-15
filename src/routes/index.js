/**
 * @fileoverview Router principal da aplicação.
 *
 * Decisão arquitetural: Router central que agrega todos os
 * módulos. Facilita a adição de novos módulos e versionamento.
 */

import { Router } from "express";

import { healthRoutes } from "../modules/health/routes/index.js";

const router = Router();

router.use("/health", healthRoutes);

export default router;
