/**
 * @fileoverview Configuração do Express (sem listen).
 *
 * Decisão arquitetural: Separar app.js de server.js permite:
 * - Testes de integração sem iniciar servidor
 * - Injeção de dependências no app
 * - Reutilização em diferentes ambientes
 *
 * Vantagens: Testabilidade, flexibilidade.
 * Desvantagens: Um arquivo a mais (aceitável).
 */

import cors from 'cors';
import helmet from 'helmet';
import express from 'express';

import env from './config/env.js';
import routes from './routes/index.js';
import { setupSwagger } from './infra/http/swagger.js';
import { notFoundHandler } from './core/middleware/notFound.js';
import { requestIdMiddleware } from './core/middleware/requestId.js';
import { globalErrorHandler } from './core/middleware/errorHandler.js';
import { requestLoggerMiddleware } from './core/logger/requestLogger.js';

/**
 * Cria e configura a instância do Express.
 * @returns {import('express').Application}
 */
export function createApp() {
  const app = express();

  // ============================================
  // Middlewares globais (ordem importa!)
  // ============================================

  // Segurança
  app.use(helmet());
  app.use(cors());

  // Análise
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Observabilidade
  app.use(requestIdMiddleware);
  app.use(requestLoggerMiddleware);

  // ============================================
  // Documentação Swagger
  // ============================================
  setupSwagger(app);

  // ============================================
  // Rotas
  // ============================================
  app.use(`${env.API_PREFIX}/${env.API_VERSION}`, routes);

  // ============================================
  // Handlers finais
  // ============================================
  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}
