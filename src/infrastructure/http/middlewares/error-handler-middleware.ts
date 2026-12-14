// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { ErrorMapper } from '../../../application/ports/error-mapper';
import { toApiErrorResponse } from '../../../domain/models/mapped-http-error';

/**
 * Middleware terminal de Express. Centraliza la serialización de errores y
 * respeta el comportamiento de Express cuando la respuesta ya fue iniciada.
 */
export class ErrorHandlerMiddleware {
  constructor(private readonly mapper: ErrorMapper) {}

  handle(
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    throw new Error('TODO(reto): handle');
  }
}