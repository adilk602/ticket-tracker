require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Ticket = require('../models/Ticket');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await Ticket.deleteMany({ title: /^TEST/ });
  await mongoose.disconnect();
});

describe('Ticket API', () => {
  let createdId;

  test('POST creates a ticket with valid data (201)', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'TEST Login broken', priority: 'High' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('TEST Login broken');
    expect(res.body.status).toBe('Open');
    createdId = res.body._id;
  });

  test('POST rejects invalid data (400)', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'ab' });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Validation failed');
  });

  test('POST with no body returns 400 instead of crashing', async () => {
    const res = await request(app).post('/api/tickets');

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Validation failed');
  });

  test('POST treats null priority as missing and uses the default', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'TEST Null priority', priority: null });

    expect(res.statusCode).toBe(201);
    expect(res.body.priority).toBe('Medium');
  });

  test('GET lists tickets', async () => {
    const res = await request(app).get('/api/tickets');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET filters by status and search', async () => {
    const res = await request(app).get('/api/tickets?status=Open&search=TEST');

    expect(res.statusCode).toBe(200);
    expect(res.body.every((t) => t.status === 'Open')).toBe(true);
  });
    test('GET rejects repeated search parameters with 400', async () => {
    const res = await request(app).get('/api/tickets?search=ab&search=cd');

    expect(res.statusCode).toBe(400);
  });
    test('GET rejects an invalid status filter with 400', async () => {
    const res = await request(app).get('/api/tickets?status=Closed');

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('status must be Open, In Progress or Resolved');
  });

  test('PUT updates a ticket', async () => {
    const res = await request(app)
      .put(`/api/tickets/${createdId}`)
      .send({ status: 'Resolved' });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('Resolved');
  });

  test('GET returns 404 for a valid but non-existent id', async () => {
    const res = await request(app).get('/api/tickets/64b000000000000000000000');

    expect(res.statusCode).toBe(404);
  });

  test('GET returns 400 for a malformed id', async () => {
    const res = await request(app).get('/api/tickets/123');

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Invalid ID format');
  });

  test('DELETE removes a ticket', async () => {
    const res = await request(app).delete(`/api/tickets/${createdId}`);

    expect(res.statusCode).toBe(200);

    const check = await request(app).get(`/api/tickets/${createdId}`);
    expect(check.statusCode).toBe(404);
  });
});