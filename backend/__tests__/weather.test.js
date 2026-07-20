const request = require('supertest');
const app = require('../app');

describe('GET /weather', () => {
    it('returns weather data for a valid city', async () => {
        const response = await request(app).get('/weather?city=Dublin,ie');
        expect(response.status).toBe(200);
        expect(response.body.name).toBe('Dublin');
    });
});

describe('GET /weather',() => {
    it('returns an error for an invalid city', async () => {
        const response = await request(app).get('/weather?city=abcdes');
        expect(response.status).toBe(404);
    })
})