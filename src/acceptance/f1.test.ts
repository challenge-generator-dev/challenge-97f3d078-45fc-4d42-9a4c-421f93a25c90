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