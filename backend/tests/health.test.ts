import { test } from 'node:test'
import request from 'supertest'
import { createApp } from '../src/app.js'

const app = createApp(async () => {})
test('liveness responds without a database', async () => {
  await request(createApp()).get('/api/v1/health').expect(200, { status: 'ok' })
})
test('readiness succeeds when the database responds', async () => {
  await request(app).get('/api/v1/health/ready').expect(200, { status: 'ready' })
})
test('readiness hides database errors', async () => {
  const offline = createApp(async () => {
    throw new Error('connection failed')
  })
  await request(offline).get('/api/v1/health/ready').expect(503, { status: 'unavailable' })
})
test('unknown routes return JSON', async () => {
  await request(app).get('/missing').expect(404, { error: 'Route not found' })
})
test('malformed JSON returns a client error', async () => {
  await request(app)
    .post('/api/v1/health')
    .type('json')
    .send('{')
    .expect(400, { error: 'Invalid request' })
})
