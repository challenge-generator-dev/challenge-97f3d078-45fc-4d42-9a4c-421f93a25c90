# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/http/routes/product-router.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-service.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/validation/product-validator.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middlewares/product-validation-middleware.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/errors/http-error-mapper.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middlewares/error-handler-middleware.ts` — La pieza p7 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/app.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e c2-1)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición de Catálogo de Productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de Endpoints — objetivo: Definir los endpoints necesarios para exponer el catálogo de productos. — entregable (NO resolver): Definición ejecutable de los endpoints del catálogo, sus casos de uso y un repositorio en memoria, verificados mediante pruebas de aceptación.
- Fase 2: Implementación de Validaciones — objetivo: Implementar las validaciones necesarias para los productos. — entregable (NO resolver): Código que implementa las validaciones de los productos.
- Fase 3: Manejo Centralizado de Errores — objetivo: Implementar un manejo centralizado de errores para los endpoints. — entregable (NO resolver): Código que implementa el manejo centralizado de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "ts-node": "10.9.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/product.ts ===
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

// === ARCHIVO: src/domain/models/product-page.ts ===
import type { Product } from './product';

/**
 * Representa una porción del catálogo junto con la metadata necesaria para que
 * el consumidor HTTP pueda navegar la colección sin conocer la persistencia.
 */
export class ProductPage {
  constructor(
    public readonly items: Product[],
    public readonly total: number,
    public readonly page: number,
    public readonly limit: number,
    public readonly totalPages: number,
  ) {}

  /**
   * Construye una página consistente a partir de los elementos ya recortados
   * por el repositorio y del total de registros que cumplen la consulta.
   */
  static from(
    items: Product[],
    total: number,
    query: { page: number; limit: number },
  ): ProductPage {
    if (!Number.isInteger(query.page) || query.page < 1) {
      throw new RangeError('La página debe ser un entero mayor o igual que 1.');
    }

    if (!Number.isInteger(query.limit) || query.limit < 1) {
      throw new RangeError('El límite debe ser un entero mayor o igual que 1.');
    }

    const safeTotal = Math.max(0, Math.trunc(total));
    const totalPages =
      safeTotal === 0 ? 0 : Math.ceil(safeTotal / query.limit);

    return new ProductPage(
      [...items],
      safeTotal,
      query.page,
      query.limit,
      totalPages,
    );
  }

  /** Alias semántico para los casos de uso que prefieren expresar creación. */
  static create(
    items: Product[],
    total: number,
    query: { page: number; limit: number },
  ): ProductPage {
    return ProductPage.from(items, total, query);
  }
}

// === ARCHIVO: src/domain/models/product-query.ts ===
export const DEFAULT_PRODUCT_PAGE = 1;
export const DEFAULT_PRODUCT_LIMIT = 20;
export const MAX_PRODUCT_LIMIT = 100;

/**
 * Criterios ya normalizados para consultar el catálogo. Los adaptadores HTTP
 * producen esta estructura después de validar la query string recibida.
 */
export class ProductQuery {
  constructor(
    public readonly page: number = DEFAULT_PRODUCT_PAGE,
    public readonly limit: number = DEFAULT_PRODUCT_LIMIT,
  ) {
    if (!Number.isInteger(page) || page < 1) {
      throw new RangeError(
        'La página debe ser un número entero mayor o igual que 1.',
      );
    }

    if (
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > MAX_PRODUCT_LIMIT
    ) {
      throw new RangeError(
        `El límite debe ser un entero entre 1 y ${MAX_PRODUCT_LIMIT}.`,
      );
    }
  }

  /**
   * Aplica los valores por defecto del contrato sin conocer el objeto Request
   * de Express. Las reglas de rechazo se ejecutan antes de llegar a este punto.
   */
  static from(
    request: { page?: number; limit?: number } = {},
  ): ProductQuery {
    return new ProductQuery(
      request.page ?? DEFAULT_PRODUCT_PAGE,
      request.limit ?? DEFAULT_PRODUCT_LIMIT,
    );
  }

  static create(
    request: { page?: number; limit?: number } = {},
  ): ProductQuery {
    return ProductQuery.from(request);
  }
}

/** Calcula el desplazamiento equivalente para repositorios paginados. */
export function getProductOffset(
  query: Pick<ProductQuery, 'page' | 'limit'>,
): number {
  return (query.page - 1) * query.limit;
}

// === ARCHIVO: src/domain/models/contract-types.ts ===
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

// === ARCHIVO: src/domain/models/mapped-http-error.ts ===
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

// === ARCHIVO: src/domain/errors/product-validation-error.ts ===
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

// === ARCHIVO: src/infrastructure/http/routes/product-router.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  Express,
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';
import type { ProductCatalog } from '../../../application/ports/product-catalog';
import { ProductQuery } from '../../../domain/models/product-query';
import type { ProductRequestValidation } from '../ports/product-request-validation';

const passthroughValidation: RequestHandler = (_request, _response, next) => {
  next();
};

/**
 * Adaptador HTTP del catálogo. Su única responsabilidad es traducir el
 * contrato REST a casos de uso: no valida reglas de negocio ni construye
 * respuestas de error, delega ambos concerns en la cadena de Express.
 */
export class ProductRouter {
  constructor(
    private readonly catalog: ProductCatalog,
    private readonly validation: ProductRequestValidation,
  ) {}

  register(app: Express): void {
    app.get(
      '/products',
      this.validationMiddleware([
        'validateListProducts',
        'listProducts',
      ]),
      this.handleListProducts,
    );

    app.get(
      '/products/:productId',
      this.validationMiddleware([
        'validateGetProductById',
        'validateProductById',
        'getProductById',
      ]),
      this.handleGetProductById,
    );
  }

  private readonly handleListProducts = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): handleListProducts');
  };

  private readonly handleGetProductById = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): handleGetProductById');
  };

  /**
   * Usa la consulta ya normalizada por el middleware cuando existe; si no,
   * traduce la query string a ProductQuery sin repetir las reglas de rechazo.
   */
  private resolveProductQuery(
    request: Request,
    response: Response,
  ): ProductQuery {
    throw new Error('TODO(reto): resolveProductQuery');
  }

  private resolveProductId(request: Request, response: Response): string {
    throw new Error('TODO(reto): resolveProductId');
  }

  private parseQueryInteger(value: unknown): number | undefined {
    throw new Error('TODO(reto): parseQueryInteger');
  }

  /**
   * Resuelve el middleware expuesto por el puerto de validación. Acepta tanto
   * una factory sin argumentos como un RequestHandler ya construido y, si el
   * puerto no publica la operación, continúa la cadena sin bloquear el contrato.
   */
  private validationMiddleware(candidateNames: string[]): RequestHandler {
    const source = (this.validation ?? {}) as unknown as Record<
      string,
      unknown
    >;

    for (const name of candidateNames) {
      const candidate = source[name];

      if (typeof candidate !== 'function') {
        continue;
      }

      if (candidate.length >= 3) {
        return candidate as RequestHandler;
      }

      const middleware = (candidate as () => unknown).call(this.validation);

      if (typeof middleware === 'function') {
        return middleware as RequestHandler;
      }
    }

    return passthroughValidation;
  }
}

// === ARCHIVO: src/application/services/product-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import type { Product } from '../../domain/models/product';
import type { ProductPage } from '../../domain/models/product-page';
import type { ProductQuery } from '../../domain/models/product-query';
import type { ProductRepository } from '../../domain/ports/product-repository';

/**
 * Caso de uso del catálogo. Coordina el puerto de persistencia y no conoce
 * Express, HTTP ni detalles de almacenamiento; los fallos del repositorio se
 * propagan sin transformarlos en resultados vacíos.
 */
export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  async listProducts(query: ProductQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  private resolveListingOperation(): (
    query: ProductQuery,
  ) => Promise<ProductPage> {
    throw new Error('TODO(reto): resolveListingOperation');
  }
}

// === ARCHIVO: src/application/validation/product-validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductValidationError } from '../../domain/errors/product-validation-error';
import type { FieldError } from '../../domain/models/contract-types';
import {
  DEFAULT_PRODUCT_LIMIT,
  DEFAULT_PRODUCT_PAGE,
  MAX_PRODUCT_LIMIT,
  ProductQuery,
} from '../../domain/models/product-query';
import type { RequestValidator } from '../ports/request-validator';

/**
 * Normaliza y valida las entradas externas antes de que lleguen a los casos de
 * uso. No depende de Express: recibe valores desconocidos y entrega modelos de
 * dominio o errores de validación con detalle por campo.
 */
export class ProductValidator implements RequestValidator {
  private static readonly MAX_PRODUCT_ID_LENGTH = 64;

  validateListQuery(query: unknown): ProductQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  validateProductId(id: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  private toQueryRecord(query: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): toQueryRecord');
  }

  private parseInteger(value: unknown): number | undefined {
    throw new Error('TODO(reto): parseInteger');
  }

  private invalidProductId(message: string): ProductValidationError {
    throw new Error('TODO(reto): invalidProductId');
  }
}

// === ARCHIVO: src/infrastructure/http/middlewares/product-validation-middleware.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { RequestValidator } from '../../../application/ports/request-validator';
import type { ProductQuery } from '../../../domain/models/product-query';
import type { ProductRequestValidation } from '../ports/product-request-validation';

/**
 * Adapta las validaciones de aplicación al contrato de middleware de Express.
 * Los valores normalizados quedan en res.locals y los errores se delegan al
 * manejador central mediante next(error).
 */
export class ProductValidationMiddleware
  implements ProductRequestValidation
{
  constructor(private readonly validator: RequestValidator) {}

  listQuery(req: Request, res: Response, next: NextFunction): void {
    throw new Error('TODO(reto): listQuery');
  }

  productId(req: Request, res: Response, next: NextFunction): void {
    throw new Error('TODO(reto): productId');
  }
}

// === ARCHIVO: src/application/errors/http-error-mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductInvariantError } from '../../domain/errors/product-invariant-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import { ProductValidationError } from '../../domain/errors/product-validation-error';
import { MappedHttpError } from '../../domain/models/mapped-http-error';
import type { ErrorMapper } from '../ports/error-mapper';

/**
 * Traduce las excepciones conocidas a un resultado HTTP estable. Los errores
 * desconocidos se reducen a una respuesta genérica para no filtrar detalles de
 * infraestructura, mensajes internos ni trazas de ejecución.
 */
export class HttpErrorMapper implements ErrorMapper {
  toHttpError(error: unknown): MappedHttpError {
    throw new Error('TODO(reto): toHttpError');
  }
}

// === ARCHIVO: src/infrastructure/http/middlewares/error-handler-middleware.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { ErrorMapper } from '../../../application/ports/error-mapper';
import { toApiErrorResponse } from '../../../domain/models/mapped-http-error';

/**
 * Middleware terminal de Express. Centraliza la serialización de errores y
 * respeta el comportamiento de Express cuando la respuesta ya fue iniciada.
 */
export class ErrorHandlerMiddleware {
  constructor(private readonly mapper: ErrorMapper) {}

  handle(
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    throw new Error('TODO(reto): handle');
  }
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import type {
  Express,
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';
import { ProductService } from '../application/services/product-service';
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { ProductPage } from '../domain/models/product-page';
import { Product } from '../domain/models/product';
import { ProductQuery } from '../domain/models/product-query';
import { ProductRouter } from '../infrastructure/http/routes/product-router';

type CatalogPort = ConstructorParameters<typeof ProductRouter>[0];
type ValidationPort = ConstructorParameters<typeof ProductRouter>[1];
type RepositoryPort = ConstructorParameters<typeof ProductService>[0];

interface ResponseDouble {
  locals: Record<string, unknown>;
  statusCode: number;
  body: unknown;
  headersSent: boolean;
  status: jest.Mock;
  json: jest.Mock;
}

function createResponseDouble(
  locals: Record<string, unknown> = {},
): ResponseDouble {
  const response: ResponseDouble = {
    locals,
    statusCode: 200,
    body: undefined,
    headersSent: false,
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockImplementation((code: number) => {
    response.statusCode = code;
    return response;
  });

  response.json.mockImplementation((payload: unknown) => {
    response.body = payload;
    response.headersSent = true;
    return response;
  });

  return response;
}

function createRequestDouble(options: {
  query?: Record<string, unknown>;
  params?: Record<string, string>;
}): Request {
  return {
    query: options.query ?? {},
    params: options.params ?? {},
  } as unknown as Request;
}

function createAppDouble(): {
  app: Express;
  routes: Map<string, RequestHandler[]>;
} {
  const routes = new Map<string, RequestHandler[]>();
  const app = {
    get: jest.fn((path: string, ...handlers: RequestHandler[]) => {
      routes.set(path, handlers);
      return app;
    }),
  };

  return { app: app as unknown as Express, routes };
}

function createValidationDouble(): ValidationPort {
  const passthrough: RequestHandler = (_request, _response, next) => next();

  return {
    validateListProducts: jest.fn(() => passthrough),
    validateGetProductById: jest.fn(() => passthrough),
  } as unknown as ValidationPort;
}

function lastHandler(
  routes: Map<string, RequestHandler[]>,
  path: string,
): RequestHandler {
  const handlers = routes.get(path);

  if (handlers === undefined || handlers.length === 0) {
    throw new Error(`La ruta ${path} no fue registrada.`);
  }

  return handlers[handlers.length - 1];
}

async function invokeHandler(
  handler: RequestHandler,
  request: Request,
  response: ResponseDouble,
  next: NextFunction,
): Promise<void> {
  const executable = handler as unknown as (
    req: Request,
    res: Response,
    nextFunction: NextFunction,
  ) => Promise<void>;

  await executable(request, response as unknown as Response, next);
}

async function captureRejection(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operación fuera rechazada.');
}

describe('ProductRouter', () => {
  it('lists-catalog-over-http', async () => {
    const products = [
      new Product('p-1', 'Teclado mecánico', 120, 8),
      new Product('p-2', 'Mouse inalámbrico', 45, 15),
    ];
    const page = ProductPage.from(products, products.length, {
      page: 1,
      limit: 2,
    });
    const listProducts = jest
      .fn<Promise<ProductPage>, [ProductQuery]>()
      .mockResolvedValue(page);
    const catalog = {
      listProducts,
      getProductById: jest.fn(),
    } as unknown as CatalogPort;
    const router = new ProductRouter(catalog, createValidationDouble());
    const { app, routes } = createAppDouble();
    router.register(app);

    const response = createResponseDouble();
    const next = jest.fn();
    const request = createRequestDouble({
      query: { page: '1', limit: '2' },
    });

    await invokeHandler(
      lastHandler(routes, '/products'),
      request,
      response,
      next as unknown as NextFunction,
    );

    expect(next).not.toHaveBeenCalled();
    expect(response.statusCode).toBe(200);
    expect(response.body).toBe(page);
    expect(listProducts).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, limit: 2 }),
    );

    const body = response.body as ProductPage;
    expect(body.items).toHaveLength(2);
    expect(body.total).toBe(2);
  });

  it('returns-empty-catalog-over-http', async () => {
    const emptyPage = ProductPage.from([], 0, { page: 1, limit: 20 });
    const listProducts = jest
      .fn<Promise<ProductPage>, [ProductQuery]>()
      .mockResolvedValue(emptyPage);
    const catalog = {
      listProducts,
      getProductById: jest.fn(),
    } as unknown as CatalogPort;
    const router = new ProductRouter(catalog, createValidationDouble());
    const { app, routes } = createAppDouble();
    router.register(app);

    const response = createResponseDouble();
    const next = jest.fn();

    await invokeHandler(
      lastHandler(routes, '/products'),
      createRequestDouble({}),
      response,
      next as unknown as NextFunction,
    );

    expect(next).not.toHaveBeenCalled();
    expect(response.statusCode).toBe(200);

    const body = response.body as ProductPage;
    expect(body.items).toEqual([]);
    expect(body.total).toBe(0);
  });

  it('forwards-catalog-failure', async () => {
    const failure = new Error('el repositorio no está disponible');
    const listProducts = jest
      .fn<Promise<ProductPage>, [ProductQuery]>()
      .mockRejectedValue(failure);
    const catalog = {
      listProducts,
      getProductById: jest.fn(),
    } as unknown as CatalogPort;
    const router = new ProductRouter(catalog, createValidationDouble());
    const { app, routes } = createAppDouble();
    router.register(app);

    const response = createResponseDouble();
    const next = jest.fn();

    await invokeHandler(
      lastHandler(routes, '/products'),
      createRequestDouble({ query: { page: '1', limit: '2' } }),
      response,
      next as unknown as NextFunction,
    );

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(failure);
    expect(response.json).not.toHaveBeenCalled();
  });
});

describe('ProductService', () => {
  it('lists-products-through-repository', async () => {
    const products = [
      new Product('p-1', 'Teclado mecánico', 120, 8),
      new Product('p-2', 'Mouse inalámbrico', 45, 15),
    ];
    const page = ProductPage.from(products, products.length, {
      page: 1,
      limit: 2,
    });
    const findAll = jest
      .fn<Promise<ProductPage>, [ProductQuery]>()
      .mockResolvedValue(page);
    const repository = {
      findAll,
      findById: jest.fn(),
    } as unknown as RepositoryPort;
    const service = new ProductService(repository);
    const query = new ProductQuery(1, 2);

    await expect(service.listProducts(query)).resolves.toBe(page);
    expect(findAll).toHaveBeenCalledWith(query);
  });

  it('returns-existing-product', async () => {
    const product = new Product('p-1', 'Teclado mecánico', 120, 8);
    const findById = jest
      .fn<Promise<Product | null>, [string]>()
      .mockResolvedValue(product);
    const repository = {
      findAll: jest.fn(),
      findById,
    } as unknown as RepositoryPort;
    const service = new ProductService(repository);

    await expect(service.getProductById('p-1')).resolves.toBe(product);
    expect(findById).toHaveBeenCalledWith('p-1');
  });

  it('rejects-missing-product', async () => {
    const findById = jest
      .fn<Promise<Product | null>, [string]>()
      .mockResolvedValue(null);
    const repository = {
      findAll: jest.fn(),
      findById,
    } as unknown as RepositoryPort;
    const service = new ProductService(repository);

    const error = await captureRejection(
      service.getProductById('producto-inexistente'),
    );

    expect(error).toBeInstanceOf(ProductNotFoundError);
    expect(error instanceof Error ? error.message : String(error)).toContain(
      'producto-inexistente',
    );
  });

  it('propagates-repository-failure', async () => {
    const failure = new Error('fallo interno del repositorio');
    const findAll = jest
      .fn<Promise<ProductPage>, [ProductQuery]>()
      .mockRejectedValue(failure);
    const repository = {
      findAll,
      findById: jest.fn(),
    } as unknown as RepositoryPort;
    const service = new ProductService(repository);

    await expect(service.listProducts(new ProductQuery())).rejects.toBe(
      failure,
    );
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import type { NextFunction, Request, Response } from 'express';
import { ProductValidationError } from '../domain/errors/product-validation-error';
import { ProductQuery } from '../domain/models/product-query';
import type { RequestValidator } from '../application/ports/request-validator';
import { ProductValidator } from '../application/validation/product-validator';
import { ProductValidationMiddleware } from '../infrastructure/http/middlewares/product-validation-middleware';

function captureValidationError(
  operation: () => unknown,
): ProductValidationError {
  try {
    operation();
  } catch (error) {
    expect(error).toBeInstanceOf(ProductValidationError);
    return error as ProductValidationError;
  }

  throw new Error('Se esperaba que la validación fuera rechazada.');
}

function createRequest(input: {
  query?: unknown;
  params?: Record<string, string>;
}): Request {
  return {
    query: input.query ?? {},
    params: input.params ?? {},
  } as unknown as Request;
}

function createResponse(): Response {
  return {
    locals: {},
  } as unknown as Response;
}

describe('ProductValidator', () => {
  const validator = new ProductValidator();

  it('applies-default-pagination', () => {
    const query = validator.validateListQuery({});

    expect(query).toBeInstanceOf(ProductQuery);
    expect(query.page).toBe(1);
    expect(query.limit).toBe(20);
  });

  it('normalizes-valid-pagination', () => {
    const query = validator.validateListQuery({
      page: '2',
      limit: '50',
    });

    expect(query.page).toBe(2);
    expect(query.limit).toBe(50);
  });

  it('rejects-invalid-page', () => {
    const error = captureValidationError(() =>
      validator.validateListQuery({ page: '0' }),
    );

    expect(
      error.details.some((detail) => detail.field === 'page'),
    ).toBe(true);
  });

  it('rejects-excessive-limit', () => {
    const error = captureValidationError(() =>
      validator.validateListQuery({ limit: '101' }),
    );

    expect(
      error.details.some((detail) => detail.field === 'limit'),
    ).toBe(true);
  });

  it('rejects-blank-product-id', () => {
    const error = captureValidationError(() =>
      validator.validateProductId('   '),
    );

    expect(error).toBeInstanceOf(ProductValidationError);
  });

  it('trims-valid-product-id', () => {
    expect(validator.validateProductId('  p-1  ')).toBe('p-1');
  });
});

describe('ProductValidationMiddleware', () => {
  it('stores-validated-list-query', () => {
    const normalizedQuery = new ProductQuery(2, 10);
    const validator = {
      validateListQuery: jest.fn().mockReturnValue(normalizedQuery),
      validateProductId: jest.fn(),
    } as unknown as RequestValidator;
    const middleware = new ProductValidationMiddleware(validator);
    const response = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    middleware.listQuery(
      createRequest({ query: { page: '2', limit: '10' } }),
      response,
      next,
    );

    expect(response.locals.productQuery).toBe(normalizedQuery);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
  });

  it('stores-validated-product-id', () => {
    const validator = {
      validateListQuery: jest.fn(),
      validateProductId: jest.fn().mockReturnValue('p-1'),
    } as unknown as RequestValidator;
    const middleware = new ProductValidationMiddleware(validator);
    const response = createResponse();
    const next = jest.fn() as unknown as NextFunction;

    middleware.productId(
      createRequest({ params: { productId: '  p-1  ' } }),
      response,
      next,
    );

    expect(response.locals.productId).toBe('p-1');
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
  });

  it('forwards-validation-failure', () => {
    const validationError = new ProductValidationError([
      { field: 'page', message: 'La página no es válida.' },
    ]);
    const validator = {
      validateListQuery: jest.fn(() => {
        throw validationError;
      }),
      validateProductId: jest.fn(() => {
        throw validationError;
      }),
    } as unknown as RequestValidator;
    const middleware = new ProductValidationMiddleware(validator);

    const listResponse = createResponse();
    const listNext = jest.fn() as unknown as NextFunction;
    middleware.listQuery(
      createRequest({ query: { page: '0' } }),
      listResponse,
      listNext,
    );

    expect(listNext).toHaveBeenCalledTimes(1);
    expect(listNext).toHaveBeenCalledWith(validationError);
    expect(listResponse.locals).not.toHaveProperty('productQuery');

    const productResponse = createResponse();
    const productNext = jest.fn() as unknown as NextFunction;
    middleware.productId(
      createRequest({ params: { productId: '   ' } }),
      productResponse,
      productNext,
    );

    expect(productNext).toHaveBeenCalledTimes(1);
    expect(productNext).toHaveBeenCalledWith(validationError);
    expect(productResponse.locals).not.toHaveProperty('productId');
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import type { Request, Response } from 'express';
import { HttpErrorMapper } from '../application/errors/http-error-mapper';
import type { ErrorMapper } from '../application/ports/error-mapper';
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { ProductValidationError } from '../domain/errors/product-validation-error';
import { MappedHttpError } from '../domain/models/mapped-http-error';
import { ErrorHandlerMiddleware } from '../infrastructure/http/middlewares/error-handler-middleware';

interface ResponseDouble {
  headersSent: boolean;
  statusCode: number;
  body: unknown;
  status: jest.Mock;
  json: jest.Mock;
}

function createResponseDouble(headersSent = false): ResponseDouble {
  const response: ResponseDouble = {
    headersSent,
    statusCode: 200,
    body: undefined,
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockImplementation((statusCode: number) => {
    response.statusCode = statusCode;
    return response;
  });
  response.json.mockImplementation((payload: unknown) => {
    response.body = payload;
    return response;
  });

  return response;
}

function createMapperDouble(mappedError: MappedHttpError): {
  mapper: ErrorMapper;
  toHttpError: jest.Mock;
} {
  const toHttpError = jest.fn().mockReturnValue(mappedError);
  return { mapper: { toHttpError }, toHttpError };
}

describe('HttpErrorMapper', () => {
  it('maps-validation-error', () => {
    const mapper = new HttpErrorMapper();
    const details = [
      {
        field: 'page',
        message: 'La página debe ser un entero mayor o igual que 1.',
      },
    ];
    const error = new ProductValidationError(
      'Los parámetros de paginación no son válidos.',
      details,
    );

    const mapped = mapper.toHttpError(error);

    expect(mapped.status).toBe(400);
    expect(mapped.code).toBe('INVALID_PRODUCT_REQUEST');
    expect(mapped.details).toStrictEqual(details);
  });

  it('maps-not-found-error', () => {
    const mapper = new HttpErrorMapper();

    const mapped = mapper.toHttpError(new ProductNotFoundError('p-404'));

    expect(mapped.status).toBe(404);
    expect(mapped.code).toBe('PRODUCT_NOT_FOUND');
  });

  it('maps-malformed-json', () => {
    const mapper = new HttpErrorMapper();
    const malformedJson = Object.assign(
      new SyntaxError('Unexpected token } in JSON'),
      { status: 400, type: 'entity.parse.failed' },
    );

    const mapped = mapper.toHttpError(malformedJson);

    expect(mapped.status).toBe(400);
    expect(mapped.code).toBe('MALFORMED_JSON');
  });

  it('maps-unknown-error-safely', () => {
    const mapper = new HttpErrorMapper();
    const sensitiveMessage =
      'No se pudo conectar a postgres://usuario:secreto@base-interna';

    const mapped = mapper.toHttpError(new Error(sensitiveMessage));
    const serialized = JSON.stringify(mapped);

    expect(mapped.status).toBe(500);
    expect(mapped.code).toBe('INTERNAL_ERROR');
    expect(mapped.message).not.toContain(sensitiveMessage);
    expect(serialized).not.toContain(sensitiveMessage);
    expect(serialized).not.toContain('postgres://');
    expect(serialized).not.toContain('stack');
  });
});

describe('ErrorHandlerMiddleware', () => {
  it('writes-mapped-error-response', () => {
    const mapped = new MappedHttpError(
      404,
      'PRODUCT_NOT_FOUND',
      'Producto no encontrado.',
    );
    const { mapper, toHttpError } = createMapperDouble(mapped);
    const middleware = new ErrorHandlerMiddleware(mapper);
    const response = createResponseDouble();
    const next = jest.fn();
    const originalError = new ProductNotFoundError('p-404');

    middleware.handle(
      originalError,
      {} as Request,
      response as unknown as Response,
      next,
    );

    expect(toHttpError).toHaveBeenCalledWith(originalError);
    expect(response.statusCode).toBe(404);
    expect(response.body).toStrictEqual({
      error: {
        code: 'PRODUCT_NOT_FOUND',
        message: 'Producto no encontrado.',
      },
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('delegates-when-headers-sent', () => {
    const mapped = new MappedHttpError(
      500,
      'INTERNAL_ERROR',
      'Error interno del servidor.',
    );
    const { mapper, toHttpError } = createMapperDouble(mapped);
    const middleware = new ErrorHandlerMiddleware(mapper);
    const response = createResponseDouble(true);
    const next = jest.fn();
    const originalError = new Error('La respuesta ya había comenzado.');

    middleware.handle(
      originalError,
      {} as Request,
      response as unknown as Response,
      next,
    );

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toBe(originalError);
    expect(toHttpError).not.toHaveBeenCalled();
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });

  it('writes-safe-internal-error', () => {
    const mapped = new MappedHttpError(
      500,
      'INTERNAL_ERROR',
      'Error interno del servidor.',
    );
    const { mapper } = createMapperDouble(mapped);
    const middleware = new ErrorHandlerMiddleware(mapper);
    const response = createResponseDouble();
    const next = jest.fn();
    const internalMessage = 'Fallo interno con credencial-secreta';

    middleware.handle(
      new Error(internalMessage),
      {} as Request,
      response as unknown as Response,
      next,
    );

    const serializedBody = JSON.stringify(response.body);
    expect(response.statusCode).toBe(500);
    expect(response.body).toStrictEqual({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor.',
      },
    });
    expect(serializedBody).not.toContain(internalMessage);
    expect(serializedBody).not.toContain('credencial-secreta');
    expect(serializedBody).not.toContain('stack');
    expect(next).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/domain/errors/product-not-found-error.ts ===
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

// === ARCHIVO: src/domain/errors/product-invariant-error.ts ===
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

// === ARCHIVO: src/domain/ports/product-repository.ts ===
import type { Product } from '../models/product';
import type { ProductPage } from '../models/product-page';
import type { ProductQuery } from '../models/product-query';

/**
 * Puerto de salida para consultar el catálogo de productos.
 *
 * El dominio define este contrato y la infraestructura lo implementa con el
 * mecanismo de almacenamiento elegido. Los casos de uso solo conocen estas
 * operaciones y no dependen de Express, SQL, archivos ni estructuras en memoria.
 */
export interface ProductRepository {
  /**
   * Recupera una página del catálogo aplicando los criterios ya normalizados.
   * La implementación debe devolver también el total para calcular la paginación.
   */
  findAll(query: ProductQuery): Promise<ProductPage>;

  /**
   * Busca un producto por su identificador exacto. Devuelve null cuando no
   * existe ningún registro asociado, permitiendo que la aplicación traduzca
   * esa ausencia al error de dominio correspondiente.
   */
  findById(id: string): Promise<Product | null>;
}

// === ARCHIVO: src/application/ports/product-catalog.ts ===
import type { Product } from '../../domain/models/product';
import type { ProductPage } from '../../domain/models/product-page';
import type { ProductQuery } from '../../domain/models/product-query';

/**
 * Puerto estrecho para los consumidores que únicamente necesitan recorrer el
 * catálogo paginado. Mantenerlo separado permite que un adaptador dependa solo
 * de la operación que realmente utiliza.
 */
export interface ListProductsUseCase {
  /**
   * Devuelve una página del catálogo para criterios ya validados.
   * La ausencia de resultados se representa con una página vacía, no con error.
   */
  listProducts(query: ProductQuery): Promise<ProductPage>;
}

/**
 * Puerto estrecho para la consulta puntual de un producto por identificador.
 */
export interface GetProductByIdUseCase {
  /**
   * Recupera un producto por su identificador normalizado.
   * Rechaza con el error de dominio correspondiente cuando no existe.
   */
  getProductById(id: string): Promise<Product>;
}

/**
 * Puerto de entrada que agrupa los casos de uso de consulta del catálogo.
 *
 * Los adaptadores HTTP dependen de este contrato y no de la implementación
 * concreta, de modo que la capa de aplicación permanece aislada de Express y
 * de la tecnología de persistencia utilizada por el repositorio.
 */
export interface ProductCatalog
  extends ListProductsUseCase,
    GetProductByIdUseCase {}

// === ARCHIVO: src/application/ports/request-validator.ts ===
import type { ProductQuery } from '../../domain/models/product-query';

/**
 * Contrato genérico de validación de solicitudes externas.
 *
 * Cada adaptador de entrada (HTTP, mensajería o CLI) puede ofrecer su propia
 * implementación sin que los consumidores conozcan el formato de origen. Los
 * parámetros de tipo permiten reutilizar el contrato con otras consultas o
 * identificadores manteniendo valores por defecto alineados con el catálogo.
 */
export interface RequestValidator<
  TListQueryInput = unknown,
  TListQueryOutput = ProductQuery,
  TProductIdInput = unknown,
  TProductIdOutput = string,
> {
  /**
   * Valida y normaliza los criterios de paginación recibidos.
   * Debe fallar con un error de dominio cuando la entrada no cumple el contrato.
   */
  validateListQuery(query: TListQueryInput): TListQueryOutput;

  /**
   * Valida y normaliza el identificador de un producto.
   * La forma devuelta es la que los casos de uso reciben para consultar.
   */
  validateProductId(id: TProductIdInput): TProductIdOutput;
}

/**
 * Alias del contrato aplicado a las operaciones de productos, útil para
 * expresar la intención en los puntos de composición de la aplicación.
 */
export type ProductRequestValidator = RequestValidator;

// === ARCHIVO: src/infrastructure/http/ports/product-request-validation.ts ===
import type { RequestHandler } from 'express';
import type {
  GetProductByIdRequest,
  ListProductsRequest,
} from '../../../domain/models/contract-types';
import type { ProductQuery } from '../../../domain/models/product-query';

/**
 * Claves utilizadas para publicar en res.locals los valores que ya fueron
 * validados por los middlewares. El router consume estos valores y no repite
 * las reglas de validación sobre la query string ni sobre los parámetros.
 */
export const PRODUCT_QUERY_LOCAL = 'productQuery';
export const PRODUCT_ID_LOCAL = 'productId';

/**
 * Consulta de listado una vez normalizada por el validador. Los valores ya son
 * numéricos y respetan los valores por defecto del contrato público.
 */
export type ValidatedProductListRequest = Required<ListProductsRequest>;

/**
 * Parámetros de ruta una vez normalizados por el validador del identificador.
 */
export type ValidatedProductByIdRequest = GetProductByIdRequest;

/**
 * Valores que los middlewares dejan disponibles para el resto de la cadena.
 * Ambos campos son opcionales porque cada endpoint publica solo el suyo.
 */
export interface ProductRequestLocals {
  productQuery?: ProductQuery;
  productId?: string;
}

/**
 * Puerto que agrupa los middlewares de validación de las solicitudes HTTP del
 * catálogo. El router recibe este contrato para encadenar la validación antes
 * del handler sin conocer la implementación concreta ni sus reglas internas.
 */
export interface ProductRequestValidation {
  /** Valida la query string de GET /products y publica un ProductQuery. */
  readonly listQuery: RequestHandler;

  /** Valida el parámetro productId de GET /products/:productId. */
  readonly productId: RequestHandler;
}

// === ARCHIVO: src/application/ports/error-mapper.ts ===
import type { MappedHttpError } from '../../domain/models/mapped-http-error';

/**
 * Puerto de salida para traducir errores de dominio, aplicación o infraestructura
 * a una representación HTTP independiente de Express.
 */
export interface ErrorMapper {
  toHttpError(error: unknown): MappedHttpError;
}

// === ARCHIVO: src/application/validation/product-integrity-validator.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/in-memory-product-repository.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/product-seed.ts ===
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

// === ARCHIVO: src/app.ts ===
import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from 'express';

import { HttpErrorMapper } from './application/errors/http-error-mapper';
import type { ErrorMapper } from './application/ports/error-mapper';
import type { ProductCatalog } from './application/ports/product-catalog';
import { ProductService } from './application/services/product-service';
import { ProductValidator } from './application/validation/product-validator';
import {
  createHealthStatus,
  type HealthStatus,
} from './domain/models/contract-types';
import type { ProductRepository } from './domain/ports/product-repository';
import { ErrorHandlerMiddleware } from './infrastructure/http/middlewares/error-handler-middleware';
import { ProductValidationMiddleware } from './infrastructure/http/middlewares/product-validation-middleware';
import type { ProductRequestValidation } from './infrastructure/http/ports/product-request-validation';
import { ProductRouter } from './infrastructure/http/routes/product-router';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';

/**
 * Compone los adaptadores con sus puertos. La aplicación solo conecta piezas:
 * las rutas, la validación y el catálogo viven en sus propios módulos.
 */
export function createApp(): Express {
  const app = express();
  const repository: ProductRepository = new InMemoryProductRepository();
  const catalog: ProductCatalog = new ProductService(repository);
  const validator = new ProductValidator();
  const requestValidation: ProductRequestValidation =
    new ProductValidationMiddleware(validator);
  const errorMapper: ErrorMapper = new HttpErrorMapper();
  const errorHandler = new ErrorHandlerMiddleware(errorMapper);
  const catalogRoutes = new ProductRouter(catalog, requestValidation);

  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/health', (_request: Request, response: Response): void => {
    const health: HealthStatus = createHealthStatus();
    response.json(health);
  });

  catalogRoutes.register(app);

  app.use(
    (
      error: unknown,
      request: Request,
      response: Response,
      next: NextFunction,
    ): void => {
      errorHandler.handle(error, request, response, next);
    },
  );

  return app;
}

/** Instancia compartida por el servidor; no abre puertos ni conexiones. */
export const app: Express = createApp();

export default app;

// === ARCHIVO: src/server.ts ===
import {
  createServer as createNodeHttpServer,
  type Server,
} from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

const MAX_TCP_PORT = 65_535;

/**
 * Resuelve el puerto sin convertir una variable ausente o inválida en un fallo
 * de arranque. El valor cero se conserva para permitir puertos efímeros en tests.
 */
export function resolvePort(
  rawPort: string | undefined = process.env.PORT,
): number {
  const candidate = rawPort?.trim();

  if (candidate === undefined || candidate === '') {
    return DEFAULT_PORT;
  }

  const port = Number(candidate);

  if (
    !Number.isInteger(port) ||
    port < 0 ||
    port > MAX_TCP_PORT
  ) {
    console.warn(
      `El puerto "${rawPort}" no es válido; se utilizará ${DEFAULT_PORT}.`,
    );
    return DEFAULT_PORT;
  }

  return port;
}

/** Crea el servidor HTTP sin abrir todavía el socket de escucha. */
export function createServer(application: Express): Server {
  return createNodeHttpServer(application);
}

function reportServerError(error: NodeJS.ErrnoException): void {
  console.error(`Error del servidor HTTP: ${error.message}`);
  process.exitCode = 1;
}

/**
 * Inicia la escucha de forma síncrona respecto de la apertura del socket y
 * devuelve el servidor para que el punto de entrada administre su ciclo de vida.
 */
export function startServer(
  port: number = resolvePort(),
  application: Express = createApp(),
): Server {
  const server = createServer(application);

  server.on('error', reportServerError);
  server.listen(port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null
        ? address.port
        : port;

    console.log(
      `Servidor HTTP escuchando en http://localhost:${listeningPort}`,
    );
  });

  return server;
}

export default startServer;

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';

import { startServer } from './server';

/**
 * Punto de entrada del proceso HTTP.
 *
 * La resolución del puerto, la construcción de la aplicación Express y el
 * registro de errores del socket permanecen en sus módulos correspondientes.
 * Este archivo únicamente compone esas piezas y delega el arranque, sin abrir
 * conexiones externas ni ejecutar tareas de infraestructura que puedan impedir
 * que el servidor comience a escuchar.
 */
export function bootstrap(): Server {
  return startServer();
}

/**
 * Permite importar bootstrap desde pruebas u otros módulos sin iniciar un
 * servidor como efecto secundario. Cuando Node ejecuta este archivo de forma
 * directa, require.main coincide con module y se inicia el proceso HTTP.
 */
function isDirectExecution(): boolean {
  return require.main === module;
}

if (isDirectExecution()) {
  bootstrap();
}
```
