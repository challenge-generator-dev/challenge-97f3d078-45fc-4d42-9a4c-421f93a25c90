import { Product, isProduct } from '../../domain/models/product';
import { ProductPage } from '../../domain/models/product-page';
import {
  getProductOffset,
  ProductQuery,
} from '../../domain/models/product-query';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import type { ProductRepository } from '../../domain/ports/product-repository';
import type { ProductSeed } from './product-seed';
import * as ProductSeedModule from './product-seed';

/**
 * Catálogo mínimo de respaldo. Solo se utiliza cuando la semilla entregada al
 * repositorio no contiene productos reconocibles, de modo que la aplicación
 * conserve un comportamiento observable aun sin fuente de datos externa.
 */
const FALLBACK_PRODUCTS: ReadonlyArray<{
  id: string;
  name: string;
  price: number;
  stock: number;
}> = [
  { id: 'prod-001', name: 'Teclado mecánico', price: 280000, stock: 12 },
  { id: 'prod-002', name: 'Mouse inalámbrico', price: 95000, stock: 30 },
  { id: 'prod-003', name: 'Monitor 27 pulgadas', price: 920000, stock: 8 },
  { id: 'prod-004', name: 'Audífonos bluetooth', price: 210000, stock: 20 },
  { id: 'prod-005', name: 'Base refrigerante', price: 130000, stock: 15 },
  { id: 'prod-006', name: 'Cámara web HD', price: 175000, stock: 10 },
];

const SEED_ACCESSOR_METHODS = [
  'toArray',
  'all',
  'list',
  'getProducts',
  'getItems',
  'asList',
  'values',
] as const;

type ProductSeedSource =
  | ProductSeed
  | ReadonlyArray<Product>
  | { readonly products: ReadonlyArray<Product> }
  | { readonly items: ReadonlyArray<Product> };

/**
 * Adaptador de salida que mantiene el catálogo en memoria.
 *
 * La semilla se normaliza al construir el repositorio y se mantiene una copia
 * por producto para evitar que consumidores posteriores muten el almacenamiento
 * interno. La paginación se resuelve aquí porque el puerto ya recibe criterios
 * de dominio y devuelve una página completa. La orquestación de las consultas
 * HTTP pertenece al servicio de aplicación, no a este adaptador.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly products: Product[];
  private readonly productsById: Map<string, Product>;

  constructor(seed?: ProductSeedSource) {
    const fromArgument = InMemoryProductRepository.extractProducts(seed);
    const fromSeedModule =
      fromArgument.length > 0
        ? []
        : InMemoryProductRepository.extractProducts(ProductSeedModule);
    const selectedProducts =
      fromArgument.length > 0
        ? fromArgument
        : fromSeedModule.length > 0
          ? fromSeedModule
          : FALLBACK_PRODUCTS.map((product) => Product.from(product));

    this.products = InMemoryProductRepository.uniqueById(selectedProducts);
    this.productsById = new Map(
      this.products.map((product) => [product.id, product]),
    );
  }

  /** Devuelve todos los productos cuando no se solicitan criterios de página. */
  findAll(): Promise<Product[]>;
  /** Devuelve la porción del catálogo indicada por la consulta normalizada. */
  findAll(query: ProductQuery): Promise<ProductPage>;
  async findAll(query?: ProductQuery): Promise<Product[] | ProductPage> {
    if (query === undefined) {
      return this.products.map((product) => Product.from(product));
    }

    const normalizedQuery = InMemoryProductRepository.normalizeQuery(query);
    const offset = getProductOffset(normalizedQuery);
    const items = this.products
      .slice(offset, offset + normalizedQuery.limit)
      .map((product) => Product.from(product));

    return ProductPage.from(items, this.products.length, normalizedQuery);
  }

  /** Alias orientado a los casos de uso que nombran la operación como listado. */
  async list(query: ProductQuery): Promise<ProductPage> {
    return this.findAll(query);
  }

  /** Recupera una copia del producto o undefined cuando el id no existe. */
  findById(id: string): Promise<Product | undefined>;
  findById(id: string): Promise<Product | null>;
  async findById(id: string): Promise<Product | null | undefined> {
    const normalizedId = typeof id === 'string' ? id.trim() : id;
    const product = this.productsById.get(normalizedId);

    return product === undefined ? undefined : Product.from(product);
  }

  /** Alias de lectura puntual para consumidores que usan getById. */
  async getById(id: string): Promise<Product | undefined> {
    return this.findById(id);
  }

  /**
   * Variante explícita para flujos que prefieren resolver la ausencia como
   * excepción en lugar de comprobar el valor devuelto por findById.
   */
  async requireById(id: string): Promise<Product> {
    const product = await this.findById(id);

    if (product === undefined) {
      throw InMemoryProductRepository.buildNotFoundError(id);
    }

    return product;
  }

  /** Cantidad total de productos disponibles para construir metadata. */
  async count(): Promise<number> {
    return this.products.length;
  }

  private static normalizeQuery(
    query: ProductQuery | { page?: number; limit?: number },
  ): ProductQuery {
    return query instanceof ProductQuery
      ? query
      : ProductQuery.from(query ?? {});
  }

  private static buildNotFoundError(productId: string): Error {
    const NotFoundErrorConstructor = ProductNotFoundError as unknown as new (
      id: string,
    ) => Error;

    return new NotFoundErrorConstructor(productId);
  }

  private static uniqueById(products: Product[]): Product[] {
    const productsById = new Map<string, Product>();

    for (const product of products) {
      if (!productsById.has(product.id)) {
        productsById.set(product.id, Product.from(product));
      }
    }

    return Array.from(productsById.values());
  }

  /**
   * Extrae productos desde las formas habituales de una semilla: arreglos,
   * colecciones iterables, objetos con propiedad products/items o instancias
   * que exponen un accesor sin argumentos. La búsqueda es tolerante porque el
   * puerto de persistencia no debe acoplarse a la representación de la semilla.
   */
  private static extractProducts(source: unknown): Product[] {
    const found: Product[] = [];
    const visited = new Set<unknown>();

    const visit = (candidate: unknown, depth: number): void => {
      if (found.length > 0 || candidate === null || candidate === undefined) {
        return;
      }

      if (depth > 5 || visited.has(candidate)) {
        return;
      }

      const candidateType = typeof candidate;

      if (candidateType !== 'object' && candidateType !== 'function') {
        return;
      }

      visited.add(candidate);

      if (isProduct(candidate)) {
        found.push(Product.from(candidate));
        return;
      }

      if (Array.isArray(candidate)) {
        const products = candidate
          .filter(isProduct)
          .map((product) => Product.from(product));

        if (products.length > 0) {
          found.push(...products);
          return;
        }

        for (const item of candidate) {
          visit(item, depth + 1);
        }

        return;
      }

      if (candidate instanceof Map || candidate instanceof Set) {
        visit(Array.from(candidate.values()), depth + 1);
        return;
      }

      const record = candidate as Record<string, unknown>;

      for (const methodName of SEED_ACCESSOR_METHODS) {
        let accessor: unknown;

        try {
          accessor = record[methodName];
        } catch {
          continue;
        }

        if (typeof accessor === 'function') {
          try {
            visit(accessor.call(candidate), depth + 1);
          } catch {
            // Un accesor opcional que falle no invalida el resto de la semilla.
          }
        }
      }

      let keys: string[] = [];

      try {
        keys = Object.keys(record);
      } catch {
        keys = [];
      }

      for (const key of keys) {
        let value: unknown;

        try {
          value = record[key];
        } catch {
          continue;
        }

        visit(value, depth + 1);
      }

      try {
        if (Symbol.iterator in (candidate as object)) {
          visit(Array.from(candidate as Iterable<unknown>), depth + 1);
        }
      } catch {
        // La semilla no tiene por qué ser iterable; se ignoran esos casos.
      }
    };

    visit(source, 0);

    return found;
  }
}

export default InMemoryProductRepository;