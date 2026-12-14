import type { FieldError } from '../models/contract-types';

/**
 * Representa el incumplimiento de una regla propia del producto, como un nombre
 * duplicado o un precio negativo. Estas reglas pertenecen al dominio y no deben
 * confundirse con los errores de formato de una solicitud HTTP.
 */
export class ProductInvariantError extends Error {
  readonly name = 'ProductInvariantError';
  readonly code: string;
  readonly statusCode: number;
  readonly details: FieldError[];

  constructor(message: string, details?: FieldError[]);
  constructor(details: FieldError[]);
  constructor(
    messageOrDetails: string | FieldError[] = 'El producto no cumple las invariantes del catálogo.',
    details: FieldError[] = [],
    code = 'PRODUCT_INVARIANT_VIOLATION',
    statusCode = 422,
  ) {
    const message = Array.isArray(messageOrDetails)
      ? 'El producto no cumple las invariantes del catálogo.'
      : messageOrDetails;

    super(message);

    this.code = code;
    this.statusCode = statusCode;
    this.details = Array.isArray(messageOrDetails)
      ? [...messageOrDetails]
      : [...details];

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Construye la violación asociada a un nombre ya registrado. */
  static duplicateName(name: string): ProductInvariantError {
    const normalizedName = name.trim();

    return new ProductInvariantError(
      `Ya existe un producto con el nombre "${normalizedName}".`,
      [
        {
          field: 'name',
          message: 'El nombre del producto debe ser único.',
        },
      ],
      'PRODUCT_NAME_DUPLICATED',
      409,
    );
  }

  /** Construye la violación asociada a un precio negativo o no finito. */
  static invalidPrice(price: number): ProductInvariantError {
    return new ProductInvariantError(
      'El precio del producto debe ser un número finito mayor o igual que cero.',
      [
        {
          field: 'price',
          message: `El valor recibido (${String(price)}) no es un precio válido.`,
        },
      ],
      'PRODUCT_INVALID_PRICE',
      422,
    );
  }

  /** Construye la violación asociada a un stock que no es entero no negativo. */
  static invalidStock(stock: number): ProductInvariantError {
    return new ProductInvariantError(
      'El stock del producto debe ser un número entero mayor o igual que cero.',
      [
        {
          field: 'stock',
          message: `El valor recibido (${String(stock)}) no es un stock válido.`,
        },
      ],
      'PRODUCT_INVALID_STOCK',
      422,
    );
  }

  hasDetails(): boolean {
    return this.details.length > 0;
  }

  detailsFor(field: string): FieldError[] {
    return this.details.filter((detail) => detail.field === field);
  }
}