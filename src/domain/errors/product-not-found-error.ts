/**
 * Error de dominio que representa la ausencia de un producto en el catálogo.
 * Conserva el identificador consultado para que los adaptadores puedan construir
 * una respuesta útil sin acoplarse a la tecnología de persistencia.
 */
export class ProductNotFoundError extends Error {
  readonly name = 'ProductNotFoundError';
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly statusCode = 404;
  readonly productId: string;

  constructor(productId: string, message?: string) {
    const normalizedId =
      typeof productId === 'string' ? productId.trim() : '';

    super(
      message ??
        `No se encontró un producto con identificador "${
          normalizedId || 'desconocido'
        }".`,
    );

    this.productId = normalizedId;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Crea el error a partir del identificador normalizado por la aplicación. */
  static forId(productId: string): ProductNotFoundError {
    return new ProductNotFoundError(productId);
  }

  /** Expone una representación segura para registros y respuestas públicas. */
  toJSON(): {
    code: string;
    message: string;
    productId: string;
  } {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}