const request = require('supertest');
const app = require('../app');
const db = require('../db');

describe('POST /favorites', () => {
    it('receives the user favorite city', async () => {
        const response = await request(app)
        .post('/favorites')
        .send({city:'Dublin'});

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('City added to favorites')
  });
});

afterAll(() => {
  db.close();
});


