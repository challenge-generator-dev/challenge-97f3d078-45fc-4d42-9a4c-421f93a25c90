import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from 'express';

import { HttpErrorMapper } from './application/errors/http-error-mapper';
import type { ErrorMapper } from './application/ports/error-mapper';
import type { ProductCatalog } from './application/ports/product-catalog';
import { ProductService } from './application/services/product-service';
import { ProductValidator } from './application/validation/product-validator';
import {
  createHealthStatus,
  type HealthStatus,
} from './domain/models/contract-types';
import type { ProductRepository } from './domain/ports/product-repository';
import { ErrorHandlerMiddleware } from './infrastructure/http/middlewares/error-handler-middleware';
import { ProductValidationMiddleware } from './infrastructure/http/middlewares/product-validation-middleware';
import type { ProductRequestValidation } from './infrastructure/http/ports/product-request-validation';
import { ProductRouter } from './infrastructure/http/routes/product-router';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';

/**
 * Compone los adaptadores con sus puertos. La aplicación solo conecta piezas:
 * las rutas, la validación y el catálogo viven en sus propios módulos.
 */
export function createApp(): Express {
  const app = express();
  const repository: ProductRepository = new InMemoryProductRepository();
  const catalog: ProductCatalog = new ProductService(repository);
  const validator = new ProductValidator();
  const requestValidation: ProductRequestValidation =
    new ProductValidationMiddleware(validator);
  const errorMapper: ErrorMapper = new HttpErrorMapper();
  const errorHandler = new ErrorHandlerMiddleware(errorMapper);
  const catalogRoutes = new ProductRouter(catalog, requestValidation);

  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/health', (_request: Request, response: Response): void => {
    const health: HealthStatus = createHealthStatus();
    response.json(health);
  });

  catalogRoutes.register(app);

  app.use(
    (
      error: unknown,
      request: Request,
      response: Response,
      next: NextFunction,
    ): void => {
      errorHandler.handle(error, request, response, next);
    },
  );

  return app;
}

/** Instancia compartida por el servidor; no abre puertos ni conexiones. */
export const app: Express = createApp();

export default app;