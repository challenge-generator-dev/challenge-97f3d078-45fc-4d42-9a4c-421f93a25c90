import type {
  ApiErrorResponse,
  FieldError,
} from './contract-types';
import { createApiErrorResponse } from './contract-types';

/** Datos necesarios para construir un error HTTP ya clasificado. */
export interface MappedHttpErrorInput {
  status: number;
  code: string;
  message: string;
  details?: FieldError[];
}

/**
 * Resultado del mapeo entre una excepción de aplicación o dominio y la
 * respuesta HTTP pública. No contiene objetos Request ni Response.
 */
export class MappedHttpError {
  constructor(
    public readonly status: number,
    public readonly code: string,
    public readonly message: string,
    public readonly details?: FieldError[],
  ) {}

  static from(input: MappedHttpErrorInput): MappedHttpError {
    return new MappedHttpError(
      input.status,
      input.code,
      input.message,
      input.details?.map((detail) => ({ ...detail })),
    );
  }
}

/** Convierte el error mapeado al sobre serializable expuesto por la API. */
export function toApiErrorResponse(
  mappedError: MappedHttpError,
): ApiErrorResponse {
  return createApiErrorResponse(
    mappedError.code,
    mappedError.message,
    mappedError.details,
  );
}