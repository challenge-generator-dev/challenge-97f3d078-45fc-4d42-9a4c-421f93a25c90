// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  Express,
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';
import type { ProductCatalog } from '../../../application/ports/product-catalog';
import { ProductQuery } from '../../../domain/models/product-query';
import type { ProductRequestValidation } from '../ports/product-request-validation';

const passthroughValidation: RequestHandler = (_request, _response, next) => {
  next();
};

/**
 * Adaptador HTTP del catálogo. Su única responsabilidad es traducir el
 * contrato REST a casos de uso: no valida reglas de negocio ni construye
 * respuestas de error, delega ambos concerns en la cadena de Express.
 */
export class ProductRouter {
  constructor(
    private readonly catalog: ProductCatalog,
    private readonly validation: ProductRequestValidation,
  ) {}

  register(app: Express): void {
    app.get(
      '/products',
      this.validationMiddleware([
        'validateListProducts',
        'listProducts',
      ]),
      this.handleListProducts,
    );

    app.get(
      '/products/:productId',
      this.validationMiddleware([
        'validateGetProductById',
        'validateProductById',
        'getProductById',
      ]),
      this.handleGetProductById,
    );
  }

  private readonly handleListProducts = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): handleListProducts');
  };

  private readonly handleGetProductById = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): handleGetProductById');
  };

  /**
   * Usa la consulta ya normalizada por el middleware cuando existe; si no,
   * traduce la query string a ProductQuery sin repetir las reglas de rechazo.
   */
  private resolveProductQuery(
    request: Request,
    response: Response,
  ): ProductQuery {
    throw new Error('TODO(reto): resolveProductQuery');
  }

  private resolveProductId(request: Request, response: Response): string {
    throw new Error('TODO(reto): resolveProductId');
  }

  private parseQueryInteger(value: unknown): number | undefined {
    throw new Error('TODO(reto): parseQueryInteger');
  }

  /**
   * Resuelve el middleware expuesto por el puerto de validación. Acepta tanto
   * una factory sin argumentos como un RequestHandler ya construido y, si el
   * puerto no publica la operación, continúa la cadena sin bloquear el contrato.
   */
  private validationMiddleware(candidateNames: string[]): RequestHandler {
    const source = (this.validation ?? {}) as unknown as Record<
      string,
      unknown
    >;

    for (const name of candidateNames) {
      const candidate = source[name];

      if (typeof candidate !== 'function') {
        continue;
      }

      if (candidate.length >= 3) {
        return candidate as RequestHandler;
      }

      const middleware = (candidate as () => unknown).call(this.validation);

      if (typeof middleware === 'function') {
        return middleware as RequestHandler;
      }
    }

    return passthroughValidation;
  }
}