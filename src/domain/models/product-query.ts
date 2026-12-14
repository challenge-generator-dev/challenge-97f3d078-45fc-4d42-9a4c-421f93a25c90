export const DEFAULT_PRODUCT_PAGE = 1;
export const DEFAULT_PRODUCT_LIMIT = 20;
export const MAX_PRODUCT_LIMIT = 100;

/**
 * Criterios ya normalizados para consultar el catálogo. Los adaptadores HTTP
 * producen esta estructura después de validar la query string recibida.
 */
export class ProductQuery {
  constructor(
    public readonly page: number = DEFAULT_PRODUCT_PAGE,
    public readonly limit: number = DEFAULT_PRODUCT_LIMIT,
  ) {
    if (!Number.isInteger(page) || page < 1) {
      throw new RangeError(
        'La página debe ser un número entero mayor o igual que 1.',
      );
    }

    if (
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > MAX_PRODUCT_LIMIT
    ) {
      throw new RangeError(
        `El límite debe ser un entero entre 1 y ${MAX_PRODUCT_LIMIT}.`,
      );
    }
  }

  /**
   * Aplica los valores por defecto del contrato sin conocer el objeto Request
   * de Express. Las reglas de rechazo se ejecutan antes de llegar a este punto.
   */
  static from(
    request: { page?: number; limit?: number } = {},
  ): ProductQuery {
    return new ProductQuery(
      request.page ?? DEFAULT_PRODUCT_PAGE,
      request.limit ?? DEFAULT_PRODUCT_LIMIT,
    );
  }

  static create(
    request: { page?: number; limit?: number } = {},
  ): ProductQuery {
    return ProductQuery.from(request);
  }
}

/** Calcula el desplazamiento equivalente para repositorios paginados. */
export function getProductOffset(
  query: Pick<ProductQuery, 'page' | 'limit'>,
): number {
  return (query.page - 1) * query.limit;
}