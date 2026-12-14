import type { RequestHandler } from 'express';
import type {
  GetProductByIdRequest,
  ListProductsRequest,
} from '../../../domain/models/contract-types';
import type { ProductQuery } from '../../../domain/models/product-query';

/**
 * Claves utilizadas para publicar en res.locals los valores que ya fueron
 * validados por los middlewares. El router consume estos valores y no repite
 * las reglas de validación sobre la query string ni sobre los parámetros.
 */
export const PRODUCT_QUERY_LOCAL = 'productQuery';
export const PRODUCT_ID_LOCAL = 'productId';

/**
 * Consulta de listado una vez normalizada por el validador. Los valores ya son
 * numéricos y respetan los valores por defecto del contrato público.
 */
export type ValidatedProductListRequest = Required<ListProductsRequest>;

/**
 * Parámetros de ruta una vez normalizados por el validador del identificador.
 */
export type ValidatedProductByIdRequest = GetProductByIdRequest;

/**
 * Valores que los middlewares dejan disponibles para el resto de la cadena.
 * Ambos campos son opcionales porque cada endpoint publica solo el suyo.
 */
export interface ProductRequestLocals {
  productQuery?: ProductQuery;
  productId?: string;
}

/**
 * Puerto que agrupa los middlewares de validación de las solicitudes HTTP del
 * catálogo. El router recibe este contrato para encadenar la validación antes
 * del handler sin conocer la implementación concreta ni sus reglas internas.
 */
export interface ProductRequestValidation {
  /** Valida la query string de GET /products y publica un ProductQuery. */
  readonly listQuery: RequestHandler;

  /** Valida el parámetro productId de GET /products/:productId. */
  readonly productId: RequestHandler;
}