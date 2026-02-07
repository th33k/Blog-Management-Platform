const ApiError = require('../src/utils/ApiError');

describe('ApiError', () => {
  test('should create error with status code and message', () => {
    const error = new ApiError(400, 'Bad request');
    expect(error.statusCode).toBe(400);
    expect(error.message).toBe('Bad request');
    expect(error.isOperational).toBe(true);
  });

  test('should create bad request error', () => {
    const error = ApiError.badRequest('Invalid input', ['field is required']);
    expect(error.statusCode).toBe(400);
    expect(error.details).toEqual(['field is required']);
  });

  test('should create unauthorized error', () => {
    const error = ApiError.unauthorized();
    expect(error.statusCode).toBe(401);
    expect(error.message).toBe('Unauthorized');
  });

  test('should create forbidden error', () => {
    const error = ApiError.forbidden();
    expect(error.statusCode).toBe(403);
    expect(error.message).toBe('Forbidden');
  });

  test('should create not found error', () => {
    const error = ApiError.notFound('User not found');
    expect(error.statusCode).toBe(404);
    expect(error.message).toBe('User not found');
  });

  test('should create conflict error', () => {
    const error = ApiError.conflict('Email already exists');
    expect(error.statusCode).toBe(409);
    expect(error.message).toBe('Email already exists');
  });

  test('should create internal error', () => {
    const error = ApiError.internal();
    expect(error.statusCode).toBe(500);
    expect(error.message).toBe('Internal server error');
  });
});
