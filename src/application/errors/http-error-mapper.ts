// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductInvariantError } from '../../domain/errors/product-invariant-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import { ProductValidationError } from '../../domain/errors/product-validation-error';
import { MappedHttpError } from '../../domain/models/mapped-http-error';
import type { ErrorMapper } from '../ports/error-mapper';

/**
 * Traduce las excepciones conocidas a un resultado HTTP estable. Los errores
 * desconocidos se reducen a una respuesta genérica para no filtrar detalles de
 * infraestructura, mensajes internos ni trazas de ejecución.
 */
export class HttpErrorMapper implements ErrorMapper {
  toHttpError(error: unknown): MappedHttpError {
    throw new Error('TODO(reto): toHttpError');
  }
}