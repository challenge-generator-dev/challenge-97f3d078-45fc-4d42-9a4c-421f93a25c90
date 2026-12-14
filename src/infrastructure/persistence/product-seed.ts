import { Product } from '../../domain/models/product';

/**
 * Inventario inicial del catálogo. Los identificadores son estables para que
 * las consultas automatizadas puedan reproducir el mismo resultado en cada
 * ejecución, sin depender de generadores aleatorios ni de una base de datos.
 */
export const PRODUCT_SEED: Product[] = [
  new Product('prd-001', 'Teclado mecánico', 249900, 12),
  new Product('prd-002', 'Mouse inalámbrico', 89900, 30),
  new Product('prd-003', 'Monitor de 27 pulgadas', 1199900, 8),
  new Product('prd-004', 'Auriculares Bluetooth', 179900, 0),
  new Product('prd-005', 'Silla ergonómica', 899900, 5),
  new Product('prd-006', 'Escritorio ajustable', 1499900, 4),
  new Product('prd-007', 'Cámara web Full HD', 159900, 18),
  new Product('prd-008', 'Micrófono USB', 219900, 10),
];

/**
 * Alias de tipo para la colección de semillas. Los consumidores que nombran
 * la semilla como ProductSeed reciben exactamente el arreglo de productos.
 */
export type ProductSeed = Product[];

/**
 * Entrega una copia del inventario para que cada repositorio en memoria pueda
 * administrar su propia colección sin compartir el arreglo de la semilla.
 */
export function createSeedProducts(): Product[] {
  return PRODUCT_SEED.map((product) => Product.from(product));
}

/**
 * Variante singular equivalente para los puntos de composición que prefieren
 * expresar la creación de una única semilla de catálogo.
 */
export function createProductSeed(): Product[] {
  return createSeedProducts();
}