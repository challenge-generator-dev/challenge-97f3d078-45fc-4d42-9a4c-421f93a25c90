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