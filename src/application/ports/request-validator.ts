import type { ProductQuery } from '../../domain/models/product-query';

/**
 * Contrato genérico de validación de solicitudes externas.
 *
 * Cada adaptador de entrada (HTTP, mensajería o CLI) puede ofrecer su propia
 * implementación sin que los consumidores conozcan el formato de origen. Los
 * parámetros de tipo permiten reutilizar el contrato con otras consultas o
 * identificadores manteniendo valores por defecto alineados con el catálogo.
 */
export interface RequestValidator<
  TListQueryInput = unknown,
  TListQueryOutput = ProductQuery,
  TProductIdInput = unknown,
  TProductIdOutput = string,
> {
  /**
   * Valida y normaliza los criterios de paginación recibidos.
   * Debe fallar con un error de dominio cuando la entrada no cumple el contrato.
   */
  validateListQuery(query: TListQueryInput): TListQueryOutput;

  /**
   * Valida y normaliza el identificador de un producto.
   * La forma devuelta es la que los casos de uso reciben para consultar.
   */
  validateProductId(id: TProductIdInput): TProductIdOutput;
}

/**
 * Alias del contrato aplicado a las operaciones de productos, útil para
 * expresar la intención en los puntos de composición de la aplicación.
 */
export type ProductRequestValidator = RequestValidator;