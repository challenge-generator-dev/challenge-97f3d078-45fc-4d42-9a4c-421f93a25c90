import type { Product } from '../models/product';
import type { ProductPage } from '../models/product-page';
import type { ProductQuery } from '../models/product-query';

/**
 * Puerto de salida para consultar el catálogo de productos.
 *
 * El dominio define este contrato y la infraestructura lo implementa con el
 * mecanismo de almacenamiento elegido. Los casos de uso solo conocen estas
 * operaciones y no dependen de Express, SQL, archivos ni estructuras en memoria.
 */
export interface ProductRepository {
  /**
   * Recupera una página del catálogo aplicando los criterios ya normalizados.
   * La implementación debe devolver también el total para calcular la paginación.
   */
  findAll(query: ProductQuery): Promise<ProductPage>;

  /**
   * Busca un producto por su identificador exacto. Devuelve null cuando no
   * existe ningún registro asociado, permitiendo que la aplicación traduzca
   * esa ausencia al error de dominio correspondiente.
   */
  findById(id: string): Promise<Product | null>;
}