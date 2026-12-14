// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductValidationError } from '../../domain/errors/product-validation-error';
import type { FieldError } from '../../domain/models/contract-types';
import {
  DEFAULT_PRODUCT_LIMIT,
  DEFAULT_PRODUCT_PAGE,
  MAX_PRODUCT_LIMIT,
  ProductQuery,
} from '../../domain/models/product-query';
import type { RequestValidator } from '../ports/request-validator';

/**
 * Normaliza y valida las entradas externas antes de que lleguen a los casos de
 * uso. No depende de Express: recibe valores desconocidos y entrega modelos de
 * dominio o errores de validación con detalle por campo.
 */
export class ProductValidator implements RequestValidator {
  private static readonly MAX_PRODUCT_ID_LENGTH = 64;

  validateListQuery(query: unknown): ProductQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  validateProductId(id: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  private toQueryRecord(query: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): toQueryRecord');
  }

  private parseInteger(value: unknown): number | undefined {
    throw new Error('TODO(reto): parseInteger');
  }

  private invalidProductId(message: string): ProductValidationError {
    throw new Error('TODO(reto): invalidProductId');
  }
}