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