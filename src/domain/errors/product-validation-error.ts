import type { FieldError } from '../models/contract-types';

/**
 * Error de dominio para entradas o invariantes de producto que no superan la
 * validación. Conserva detalles por campo sin exponer información interna.
 */
export class ProductValidationError extends Error {
  readonly name = 'ProductValidationError';
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly details: FieldError[];

  constructor(message: string, details?: FieldError[]);
  constructor(details: FieldError[]);
  constructor(
    messageOrDetails: string | FieldError[] = 'Los datos del producto no son válidos.',
    details: FieldError[] = [],
  ) {
    const resolvedMessage =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : 'Los datos del producto no son válidos.';
    const resolvedDetails =
      typeof messageOrDetails === 'string' ? details : messageOrDetails;

    super(resolvedMessage);
    Object.setPrototypeOf(this, new.target.prototype);

    this.details = resolvedDetails.map((detail) => ({
      field: detail.field,
      message: detail.message,
    }));

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ProductValidationError);
    }
  }

  /** Indica si el error contiene al menos un detalle accionable. */
  hasDetails(): boolean {
    return this.details.length > 0;
  }

  /** Devuelve los detalles asociados a un campo concreto. */
  detailsFor(field: string): FieldError[] {
    return this.details.filter((detail) => detail.field === field);
  }
}