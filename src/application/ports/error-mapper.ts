import type { MappedHttpError } from '../../domain/models/mapped-http-error';

/**
 * Puerto de salida para traducir errores de dominio, aplicación o infraestructura
 * a una representación HTTP independiente de Express.
 */
export interface ErrorMapper {
  toHttpError(error: unknown): MappedHttpError;
}