/**
 * Entidad central del catálogo. Mantiene únicamente los datos del producto y
 * queda libre de dependencias de Express, persistencia o validación HTTP.
 */
export class Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly stock: number,
  ) {}

  /**
   * Crea una instancia a partir de una representación estructural del producto.
   * Resulta útil al materializar registros provenientes de la semilla o de un
   * repositorio sin acoplar el dominio a la tecnología de almacenamiento.
   */
  static from(props: Product): Product {
    return new Product(props.id, props.name, props.price, props.stock);
  }
}

/**
 * Comprueba en tiempo de ejecución que un valor desconocido tenga la forma de
 * un producto. La validación de reglas de negocio se mantiene separada para que
 * los casos de uso puedan reportar errores de dominio más expresivos.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isFinite(candidate.stock)
  );
}