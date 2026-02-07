const authenticate = require('../src/middleware/auth');
const jwt = require('jsonwebtoken');
const config = require('../src/config/env');

describe('Auth Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { headers: {} };
    res = {};
    next = jest.fn();
  });

  test('should reject request without authorization header', () => {
    authenticate(req, res, next);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 401 })
    );
  });

  test('should reject request with invalid token format', () => {
    req.headers.authorization = 'InvalidFormat';
    authenticate(req, res, next);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 401 })
    );
  });

  test('should reject request with invalid token', () => {
    req.headers.authorization = 'Bearer invalid-token';
    authenticate(req, res, next);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 401 })
    );
  });

  test('should accept valid token and set req.user', () => {
    const payload = { id: 1, email: 'test@test.com', role: 'user' };
    const token = jwt.sign(payload, config.jwt.secret, { expiresIn: '1h' });
    req.headers.authorization = `Bearer ${token}`;

    authenticate(req, res, next);

    expect(next).toHaveBeenCalledWith();
    expect(req.user).toBeDefined();
    expect(req.user.id).toBe(1);
    expect(req.user.email).toBe('test@test.com');
    expect(req.user.role).toBe('user');
  });

  test('should reject expired token', () => {
    const payload = { id: 1, email: 'test@test.com', role: 'user' };
    const token = jwt.sign(payload, config.jwt.secret, { expiresIn: '0s' });
    req.headers.authorization = `Bearer ${token}`;

    // Wait briefly for token to expire
    setTimeout(() => {
      authenticate(req, res, next);
      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ statusCode: 401 })
      );
    }, 100);
  });
});
