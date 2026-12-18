// Integration tests: need a running MongoDB (uses a separate devtrack_test database).
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const mongoose = require('mongoose');
const app = require('../app');
const Task = require('../models/Task');

const TEST_URI = process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/devtrack_test';
let server;
let base;

const call = async (method, path, body) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};

before(async () => {
  await mongoose.connect(TEST_URI, { serverSelectionTimeoutMS: 5000 });
  server = http.createServer(app).listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});
beforeEach(() => Task.deleteMany({}));

test('POST creates a task with defaults', async () => {
  const { status, body } = await call('POST', '/api/tasks', { title: 'Write tests' });
  assert.equal(status, 201);
  assert.equal(body.data.priority, 'Medium');
  assert.equal(body.data.status, 'Pending');
  assert.ok(body.data.createdAt && body.data.updatedAt);
});

test('POST rejects missing title, bad priority, bad date', async () => {
  assert.equal((await call('POST', '/api/tasks', { description: 'x' })).status, 400);
  assert.equal((await call('POST', '/api/tasks', { title: 'Valid title', priority: 'Urgent' })).status, 400);
  assert.equal((await call('POST', '/api/tasks', { title: 'Valid title', dueDate: 'nope' })).status, 400);
  assert.equal((await call('POST', '/api/tasks', { title: 'ab' })).status, 400); // too short (schema)
});

test('POST rejects malformed JSON', async () => {
  const { status } = await call('POST', '/api/tasks', '{bad json');
  assert.equal(status, 400);
});

test('GET lists tasks, newest first, with search and filters', async () => {
  await call('POST', '/api/tasks', { title: 'Fix login bug', priority: 'High' });
  await call('POST', '/api/tasks', { title: 'Write docs', status: 'Completed' });
  const all = await call('GET', '/api/tasks');
  assert.equal(all.body.count, 2);
  assert.equal(all.body.data[0].title, 'Write docs');
  assert.equal((await call('GET', '/api/tasks?search=LOGIN')).body.count, 1);
  assert.equal((await call('GET', '/api/tasks?status=Completed')).body.count, 1);
  assert.equal((await call('GET', '/api/tasks?priority=High')).body.data[0].title, 'Fix login bug');
  assert.equal((await call('GET', '/api/tasks?search=(')).status, 200); // regex chars are escaped
});

test('GET by id returns the task; unknown id gives 404; invalid id gives 400', async () => {
  const created = (await call('POST', '/api/tasks', { title: 'Find me' })).body.data;
  assert.equal((await call('GET', `/api/tasks/${created._id}`)).body.data.title, 'Find me');
  assert.equal((await call('GET', `/api/tasks/${new mongoose.Types.ObjectId()}`)).status, 404);
  assert.equal((await call('GET', '/api/tasks/not-an-id')).status, 400);
});

test('PUT edits fields and updates status', async () => {
  const created = (await call('POST', '/api/tasks', { title: 'Old title' })).body.data;
  const edited = await call('PUT', `/api/tasks/${created._id}`, { title: 'New title', priority: 'High' });
  assert.equal(edited.status, 200);
  assert.equal(edited.body.data.title, 'New title');
  const moved = await call('PUT', `/api/tasks/${created._id}`, { status: 'In Progress' });
  assert.equal(moved.body.data.status, 'In Progress');
  assert.equal(moved.body.data.title, 'New title');
});

test('PUT validates input, ids and missing tasks', async () => {
  const created = (await call('POST', '/api/tasks', { title: 'Task one' })).body.data;
  assert.equal((await call('PUT', `/api/tasks/${created._id}`, { status: 'Done' })).status, 400);
  assert.equal((await call('PUT', `/api/tasks/${created._id}`, {})).status, 400);
  assert.equal((await call('PUT', `/api/tasks/${created._id}`, { title: '' })).status, 400);
  assert.equal((await call('PUT', '/api/tasks/xyz', { title: 'Valid' })).status, 400);
  assert.equal((await call('PUT', `/api/tasks/${new mongoose.Types.ObjectId()}`, { title: 'Valid' })).status, 404);
});

test('DELETE removes a task; repeat gives 404; invalid id gives 400', async () => {
  const created = (await call('POST', '/api/tasks', { title: 'Delete me' })).body.data;
  assert.equal((await call('DELETE', `/api/tasks/${created._id}`)).status, 200);
  assert.equal((await call('GET', `/api/tasks/${created._id}`)).status, 404);
  assert.equal((await call('DELETE', `/api/tasks/${created._id}`)).status, 404);
  assert.equal((await call('DELETE', '/api/tasks/123')).status, 400);
});

test('unknown routes return a JSON 404', async () => {
  const { status, body } = await call('GET', '/api/nothing');
  assert.equal(status, 404);
  assert.equal(body.success, false);
});
