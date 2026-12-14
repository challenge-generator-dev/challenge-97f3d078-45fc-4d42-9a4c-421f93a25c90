// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import type { Product } from '../../domain/models/product';
import type { ProductPage } from '../../domain/models/product-page';
import type { ProductQuery } from '../../domain/models/product-query';
import type { ProductRepository } from '../../domain/ports/product-repository';

/**
 * Caso de uso del catálogo. Coordina el puerto de persistencia y no conoce
 * Express, HTTP ni detalles de almacenamiento; los fallos del repositorio se
 * propagan sin transformarlos en resultados vacíos.
 */
export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  async listProducts(query: ProductQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  private resolveListingOperation(): (
    query: ProductQuery,
  ) => Promise<ProductPage> {
    throw new Error('TODO(reto): resolveListingOperation');
  }
}