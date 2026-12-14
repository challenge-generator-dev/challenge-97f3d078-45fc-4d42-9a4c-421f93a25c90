/** Detalle puntual asociado a un campo que no superó una validación. */
export interface FieldError {
  field: string;
  message: string;
}

/** Error público incluido en todas las respuestas fallidas de la API. */
export interface ApiError {
  code: string;
  message: string;
  details?: FieldError[];
}

/** Sobre estable utilizado por los consumidores para interpretar un fallo. */
export interface ApiErrorResponse {
  error: ApiError;
}

/** Parámetros opcionales aceptados por la consulta paginada del catálogo. */
export interface ListProductsRequest {
  page?: number;
  limit?: number;
}

/** Parámetros de ruta necesarios para localizar un producto concreto. */
export interface GetProductByIdRequest {
  productId: string;
}

/** Respuesta mínima del endpoint de salud, sin dependencias externas. */
export interface HealthStatus {
  status: string;
}

export function createFieldError(
  field: string,
  message: string,
): FieldError {
  return { field, message };
}

/**
 * Construye el sobre de error omitiendo details cuando no existen detalles,
 * de modo que la respuesta conserve exactamente la forma pactada.
 */
export function createApiErrorResponse(
  code: string,
  message: string,
  details?: FieldError[],
): ApiErrorResponse {
  const error: ApiError = { code, message };

  if (details !== undefined && details.length > 0) {
    error.details = details.map((detail) => ({ ...detail }));
  }

  return { error };
}

export function createHealthStatus(status = 'ok'): HealthStatus {
  return { status };
}