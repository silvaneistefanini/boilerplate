/**
 * @fileoverview Middleware de autenticação JWT.
 *
 * Decisão arquitetural: Extrai e valida o token JWT do header
 * Authorization. Injeta o usuário decodificado no request para
 * uso nos controllers e services.
 */

import { UnauthorizedError } from '../../core/errors/AppError.js';
import { JwtTokenService } from './JwtTokenService.js';

const tokenService = new JwtTokenService();

/**
 * Middleware de autenticação JWT.
 */
export function authMiddleware(req, _res, next) {
  const authHeader = req.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Header de autorização ausente ou inválido'));
  }

  const token = authHeader.substring(7);

  try {
    const decoded = tokenService.verify(token);
    req.user = decoded;
    next();
  } catch {
    next(new UnauthorizedError('Token inválido ou expirado'));
  }
}
