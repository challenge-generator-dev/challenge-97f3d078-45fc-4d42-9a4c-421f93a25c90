// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { RequestValidator } from '../../../application/ports/request-validator';
import type { ProductQuery } from '../../../domain/models/product-query';
import type { ProductRequestValidation } from '../ports/product-request-validation';

/**
 * Adapta las validaciones de aplicación al contrato de middleware de Express.
 * Los valores normalizados quedan en res.locals y los errores se delegan al
 * manejador central mediante next(error).
 */
export class ProductValidationMiddleware
  implements ProductRequestValidation
{
  constructor(private readonly validator: RequestValidator) {}

  listQuery(req: Request, res: Response, next: NextFunction): void {
    throw new Error('TODO(reto): listQuery');
  }

  productId(req: Request, res: Response, next: NextFunction): void {
    throw new Error('TODO(reto): productId');
  }
}