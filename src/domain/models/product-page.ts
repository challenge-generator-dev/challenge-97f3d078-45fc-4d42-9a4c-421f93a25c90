import type { Product } from './product';

/**
 * Representa una porción del catálogo junto con la metadata necesaria para que
 * el consumidor HTTP pueda navegar la colección sin conocer la persistencia.
 */
export class ProductPage {
  constructor(
    public readonly items: Product[],
    public readonly total: number,
    public readonly page: number,
    public readonly limit: number,
    public readonly totalPages: number,
  ) {}

  /**
   * Construye una página consistente a partir de los elementos ya recortados
   * por el repositorio y del total de registros que cumplen la consulta.
   */
  static from(
    items: Product[],
    total: number,
    query: { page: number; limit: number },
  ): ProductPage {
    if (!Number.isInteger(query.page) || query.page < 1) {
      throw new RangeError('La página debe ser un entero mayor o igual que 1.');
    }

    if (!Number.isInteger(query.limit) || query.limit < 1) {
      throw new RangeError('El límite debe ser un entero mayor o igual que 1.');
    }

    const safeTotal = Math.max(0, Math.trunc(total));
    const totalPages =
      safeTotal === 0 ? 0 : Math.ceil(safeTotal / query.limit);

    return new ProductPage(
      [...items],
      safeTotal,
      query.page,
      query.limit,
      totalPages,
    );
  }

  /** Alias semántico para los casos de uso que prefieren expresar creación. */
  static create(
    items: Product[],
    total: number,
    query: { page: number; limit: number },
  ): ProductPage {
    return ProductPage.from(items, total, query);
  }
}