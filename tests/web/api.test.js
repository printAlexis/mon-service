const request = require('supertest');
const app = require('../../index');

describe('User API Endpoints', () => {
  describe('GET /', () => {
    test('should return welcome message', async () => {
      const res = await request(app)
        .get('/')
        .expect(200);
      expect(res.body).toEqual({ message: 'Welcome to mon-service API' });
    });
  });

  describe('GET /health', () => {
    test('should return health status', async () => {
      const res = await request(app)
        .get('/health')
        .expect(200);
      expect(res.body).toHaveProperty('status', 'OK');
      expect(res.body).toHaveProperty('userCount');
      expect(res.body).toHaveProperty('timestamp');
    });
  });

  describe('GET /users', () => {
    test('should return empty users array initially', async () => {
      const res = await request(app)
        .get('/users')
        .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('POST /users', () => {
    test('should create a new user', async () => {
      const res = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com'
        })
        .expect(201);
      
      expect(res.body).toHaveProperty('id');
      expect(res.body).toHaveProperty('name', 'John Doe');
      expect(res.body).toHaveProperty('email', 'john@example.com');
    });

    test('should return 400 if name or email is missing', async () => {
      const res = await request(app)
        .post('/users')
        .send({
          name: 'John Doe'
        })
        .expect(400);
      
      expect(res.body).toHaveProperty('error');
    });

    test('should return 400 if email is invalid', async () => {
      const res = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'invalid-email'
        })
        .expect(400);
      
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET /users/:id', () => {
    test('should get user by id', async () => {
      // First create a user
      const createRes = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com'
        });

      const userId = createRes.body.id;

      // Then get it
      const res = await request(app)
        .get(`/users/${userId}`)
        .expect(200);
      
      expect(res.body).toHaveProperty('name', 'John Doe');
      expect(res.body).toHaveProperty('email', 'john@example.com');
    });

    test('should return 404 if user not found', async () => {
      const res = await request(app)
        .get('/users/999')
        .expect(404);
      
      expect(res.body).toHaveProperty('error', 'User not found');
    });
  });

  describe('PUT /users/:id', () => {
    test('should update a user', async () => {
      // First create a user
      const createRes = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com'
        });

      const userId = createRes.body.id;

      // Then update it
      const res = await request(app)
        .put(`/users/${userId}`)
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com'
        })
        .expect(200);
      
      expect(res.body).toHaveProperty('name', 'Jane Doe');
      expect(res.body).toHaveProperty('email', 'jane@example.com');
    });

    test('should return 404 if user not found', async () => {
      const res = await request(app)
        .put('/users/999')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com'
        })
        .expect(404);
      
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('DELETE /users/:id', () => {
    test('should delete a user', async () => {
      // First create a user
      const createRes = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com'
        });

      const userId = createRes.body.id;

      // Then delete it
      const res = await request(app)
        .delete(`/users/${userId}`)
        .expect(200);
      
      expect(res.body).toHaveProperty('message');
    });

    test('should return 404 if user not found', async () => {
      const res = await request(app)
        .delete('/users/999')
        .expect(404);
      
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('404 Route', () => {
    test('should return 404 for unknown routes', async () => {
      const res = await request(app)
        .get('/unknown')
        .expect(404);
      
      expect(res.body).toHaveProperty('error', 'Not found');
    });
  });
});
