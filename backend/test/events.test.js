const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');

let serverProcess;
let serverUrl;

async function waitForServer(url, timeout = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return;
      }
    } catch {
      // keep waiting
    }
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  throw new Error('Server did not start in time');
}

test('supports create, update, and delete events', async () => {
  serverProcess = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    cwd: path.join(__dirname, '..', '..'),
    env: {
      ...process.env,
      PORT: '5011',
      MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus-events'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  serverUrl = 'http://127.0.0.1:5011';
  await waitForServer(`${serverUrl}/`);

  const createResponse = await fetch(`${serverUrl}/api/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Test Event',
      description: 'Testing CRUD flow',
      date: '2026-08-01',
      time: '18:00',
      venue: 'Library',
      category: 'tech',
      organiser: 'Student Club'
    })
  });

  const createdEvent = await createResponse.json();
  assert.equal(createResponse.status, 201);
  assert.equal(createdEvent.title, 'Test Event');

  const updateResponse = await fetch(`${serverUrl}/api/events/${createdEvent._id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Updated Test Event',
      description: 'Updated description'
    })
  });

  const updatedEvent = await updateResponse.json();
  assert.equal(updateResponse.status, 200);
  assert.equal(updatedEvent.title, 'Updated Test Event');

  const deleteResponse = await fetch(`${serverUrl}/api/events/${createdEvent._id}`, {
    method: 'DELETE'
  });

  assert.equal(deleteResponse.status, 200);
});

process.on('exit', () => {
  if (serverProcess && !serverProcess.killed) {
    serverProcess.kill('SIGTERM');
  }
});
