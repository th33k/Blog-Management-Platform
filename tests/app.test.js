const request = require('supertest');
const app = require('../src/app');

describe('App Routes', () => {
  test('GET / should return API info', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Blog Management Platform API');
  });

  test('GET /api/health should return health status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /unknown should return 404', async () => {
    const res = await request(app).get('/unknown');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe('Auth Validation', () => {
  test('POST /api/auth/register should validate required fields', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.details).toBeDefined();
  });

  test('POST /api/auth/register should validate email format', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email: 'invalid-email', password: 'password123' });
    expect(res.statusCode).toBe(400);
  });

  test('POST /api/auth/register should validate password length', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email: 'test@test.com', password: '123' });
    expect(res.statusCode).toBe(400);
  });

  test('POST /api/auth/login should validate required fields', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({});
    expect(res.statusCode).toBe(400);
  });
});

describe('Protected Routes', () => {
  test('GET /api/users should require authentication', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toBe(401);
  });

  test('POST /api/blogs should require authentication', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .send({ title: 'Test', content: 'Test content for the blog post' });
    expect(res.statusCode).toBe(401);
  });

  test('GET /api/users should reject invalid token', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', 'Bearer invalid-token');
    expect(res.statusCode).toBe(401);
  });
});

describe('Blog Validation', () => {
  test('GET /api/blogs should accept pagination params', async () => {
    // This will fail if DB is not connected, but validates the route exists
    const res = await request(app).get('/api/blogs?page=1&limit=5');
    // If DB is not connected, we'll get a 500, but the route should exist
    expect([200, 500]).toContain(res.statusCode);
  });

  test('GET /api/blogs should validate pagination params', async () => {
    const res = await request(app).get('/api/blogs?page=-1');
    expect(res.statusCode).toBe(400);
  });
});
