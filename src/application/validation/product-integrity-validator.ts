import { ProductInvariantError } from '../../domain/errors/product-invariant-error';
import { Product } from '../../domain/models/product';

/**
 * Valida las invariantes del catálogo antes de que un producto sea persistido
 * o incorporado a una semilla. La unicidad del nombre se compara sin distinguir
 * mayúsculas, minúsculas ni espacios exteriores.
 */
export class ProductIntegrityValidator {
  validate(
    product: Product,
    catalog: Iterable<Product> = [],
  ): void {
    this.validateProduct(product, catalog);
  }

  validateProduct(
    product: Product,
    catalog: Iterable<Product> = [],
  ): void {
    this.assertProduct(product);
    this.assertValidId(product.id);
    this.assertValidName(product.name);
    this.assertValidPrice(product.price);
    this.assertValidStock(product.stock);
    this.assertUniqueName(product, catalog);
  }

  validateCatalog(products: Iterable<Product>): void {
    const items = Array.from(products);
    const ids = new Set<string>();
    const names = new Map<string, string>();

    for (const product of items) {
      this.validateProduct(product);

      if (ids.has(product.id)) {
        this.fail(
          `El catálogo contiene más de un producto con el identificador "${product.id}".`,
        );
      }

      const normalizedName = this.normalizeName(product.name);
      const existingId = names.get(normalizedName);

      if (existingId !== undefined) {
        this.fail(
          `Los productos "${existingId}" y "${product.id}" comparten el nombre "${product.name}".`,
        );
      }

      ids.add(product.id);
      names.set(normalizedName, product.id);
    }
  }

  validateCollection(products: Iterable<Product>): void {
    this.validateCatalog(products);
  }

  assertUniqueName(
    candidate: Product,
    catalog: Iterable<Product>,
  ): void {
    const normalizedCandidate = this.normalizeName(candidate.name);

    for (const existing of catalog) {
      if (existing.id === candidate.id) {
        continue;
      }

      if (this.normalizeName(existing.name) === normalizedCandidate) {
        this.fail(
          `Ya existe un producto con el nombre "${existing.name}".`,
        );
      }
    }
  }

  normalizeName(name: string): string {
    return name.trim().replace(/\s+/g, ' ').toLowerCase();
  }

  private assertProduct(product: Product): void {
    if (product === null || typeof product !== 'object') {
      this.fail('El producto debe ser un objeto con datos válidos.');
    }
  }

  private assertValidId(id: string): void {
    if (typeof id !== 'string' || id.trim().length === 0) {
      this.fail('El identificador del producto no puede estar vacío.');
    }
  }

  private assertValidName(name: string): void {
    if (typeof name !== 'string' || name.trim().length === 0) {
      this.fail('El nombre del producto no puede estar vacío.');
    }
  }

  private assertValidPrice(price: number): void {
    if (!Number.isFinite(price)) {
      this.fail('El precio del producto debe ser un número finito.');
    }

    if (price < 0) {
      this.fail('El precio del producto no puede ser negativo.');
    }
  }

  private assertValidStock(stock: number): void {
    if (!Number.isInteger(stock)) {
      this.fail('El stock del producto debe ser un número entero.');
    }

    if (stock < 0) {
      this.fail('El stock del producto no puede ser negativo.');
    }
  }

  private fail(message: string): never {
    throw new ProductInvariantError(message);
  }
}