import type { Product } from '../../domain/models/product';
import type { ProductPage } from '../../domain/models/product-page';
import type { ProductQuery } from '../../domain/models/product-query';

/**
 * Puerto estrecho para los consumidores que únicamente necesitan recorrer el
 * catálogo paginado. Mantenerlo separado permite que un adaptador dependa solo
 * de la operación que realmente utiliza.
 */
export interface ListProductsUseCase {
  /**
   * Devuelve una página del catálogo para criterios ya validados.
   * La ausencia de resultados se representa con una página vacía, no con error.
   */
  listProducts(query: ProductQuery): Promise<ProductPage>;
}

/**
 * Puerto estrecho para la consulta puntual de un producto por identificador.
 */
export interface GetProductByIdUseCase {
  /**
   * Recupera un producto por su identificador normalizado.
   * Rechaza con el error de dominio correspondiente cuando no existe.
   */
  getProductById(id: string): Promise<Product>;
}

/**
 * Puerto de entrada que agrupa los casos de uso de consulta del catálogo.
 *
 * Los adaptadores HTTP dependen de este contrato y no de la implementación
 * concreta, de modo que la capa de aplicación permanece aislada de Express y
 * de la tecnología de persistencia utilizada por el repositorio.
 */
export interface ProductCatalog
  extends ListProductsUseCase,
    GetProductByIdUseCase {}