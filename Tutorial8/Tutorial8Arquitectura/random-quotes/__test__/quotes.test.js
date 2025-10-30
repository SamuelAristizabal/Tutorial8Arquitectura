const request = require('supertest');
const { createApp } = require('../src/app');

const app = createApp();

describe('Quotes API', () => {
  it('GET /quotes debe devolver un array', async () => {
    const res = await request(app).get('/quotes');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('POST /quotes debe agregar una cita nueva', async () => {
    const newQuote = { text: 'Testing is fun!', author: 'Samuel' };
    const res = await request(app).post('/quotes').send(newQuote);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('text', newQuote.text);
  });
});
