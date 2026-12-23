// Uses its own test database (TEST_MONGO_URI), which is dropped afterwards.
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_only_secret';
process.env.MONGO_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/goldmate_test';

const test = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');

test('GoldMate API', async (t) => {
  await mongoose.connect(process.env.MONGO_URI);
  await mongoose.connection.dropDatabase();
  await User.init();
  const server = app.listen(0);
  const call = async (method, path, body, token) => {
    const res = await fetch(`http://localhost:${server.address().port}/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, body: await res.json() };
  };
  const account = { name: 'Tester', email: 't@example.com', password: 'Passw0rd!' };
  let token;

  await t.test('registers a normal user, ignoring a role in the request', async () => {
    const r = await call('POST', '/auth/register', { ...account, role: 'admin' });
    assert.equal(r.status, 201);
    assert.equal(r.body.user.role, 'user');
  });
  await t.test('rejects a duplicate email and a wrong password', async () => {
    assert.equal((await call('POST', '/auth/register', account)).status, 409);
    assert.equal((await call('POST', '/auth/login', { email: account.email, password: 'nope' })).status, 401);
  });
  await t.test('blocks a normal user from admin actions', async () => {
    token = (await call('POST', '/auth/login', account)).body.token;
    assert.equal((await call('POST', '/stores', { name: 'X Store', city: 'Y' }, token)).status, 403);
  });
  await t.test('admin adds rates and the cheapest store comes first', async () => {
    await User.updateOne({ email: account.email }, { role: 'admin' });
    for (const [name, pricePerGram] of [['Costly', 7000], ['Cheap', 6000]]) {
      const store = (await call('POST', '/stores', { name, city: 'Z' }, token)).body.data;
      await call('PUT', '/rates', { store: store._id, purity: '22K', pricePerGram, makingChargePercent: 10 }, token);
    }
    const r = await call('GET', '/compare?purity=22K&grams=10');
    assert.equal(r.body.data[0].store, 'Cheap');
    assert.equal(r.body.data[0].total, 67980);
  });
  await t.test('validates input', async () => {
    assert.equal((await call('GET', '/compare?grams=-1')).status, 422);
  });
  await t.test('returns summaries and pages', async () => {
    assert.equal((await call('GET', '/analytics/summary')).body.data[0].min, 6000);
    assert.equal((await call('GET', '/analytics/stores?limit=1')).body.totalPages, 2);
  });

  server.close();
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});
