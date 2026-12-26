import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createContactMiddleware } from '../server/contact.js';
import { serviceOptions, validateContact } from '../src/validation.js';

const valid = { name: 'Ada Lovelace', email: 'ada@example.com', business: 'Example Studio', service: 'Business website', message: 'I would love a new website for my business.' };

async function fixture(t, options = {}) {
  const directory = await mkdtemp(path.join(tmpdir(), 'digidex-test-'));
  const storagePath = path.join(directory, 'leads.jsonl');
  const middleware = createContactMiddleware({ storagePath, ...options });
  const server = createServer((req, res) => middleware(req, res, () => { res.statusCode = 404; res.end(); }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => { await new Promise((resolve) => server.close(resolve)); await rm(directory, { recursive: true, force: true }); });
  return { url: `http://127.0.0.1:${server.address().port}`, storagePath };
}

function post(url, body) { return fetch(`${url}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }

test('validation reports required fields and invalid email', () => {
  assert.deepEqual(Object.keys(validateContact({})), ['name', 'email', 'service', 'message']);
  assert.match(validateContact({ ...valid, email: 'invalid' }).email, /valid email/);
  assert.match(validateContact({ ...valid, message: 'short' }).message, /10 characters/);
  assert.match(validateContact({ ...valid, service: 'unknown' }).service, /available services/);
});

test('validation accepts optional business names and all listed services', () => {
  assert.deepEqual(validateContact({ ...valid, business: '' }), {});
  for (const service of serviceOptions) assert.deepEqual(validateContact({ ...valid, service }), {});
});

test('API stores a valid lead and returns success', async (t) => {
  const { url, storagePath } = await fixture(t);
  const response = await post(url, valid);
  assert.equal(response.status, 201);
  const result = await response.json();
  assert.equal(result.success, true);
  const [lead] = (await readFile(storagePath, 'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(lead.id, result.id);
  assert.equal(lead.email, valid.email);
  assert.equal(lead.service, valid.service);
  assert.ok(lead.receivedAt);
});

test('API rejects invalid requests and unsupported methods', async (t) => {
  const { url } = await fixture(t);
  const invalid = await post(url, { ...valid, email: 'invalid' });
  assert.equal(invalid.status, 400);
  assert.equal((await invalid.json()).success, false);
  const unsupported = await fetch(`${url}/api/contact`);
  assert.equal(unsupported.status, 405);
  assert.equal(unsupported.headers.get('allow'), 'POST');
  const wrongType = await fetch(`${url}/api/contact`, { method: 'POST', body: 'hello' });
  assert.equal(wrongType.status, 415);
});

test('API ignores honeypot submissions and rate limits real requests', async (t) => {
  const { url } = await fixture(t, { rateLimit: 1 });
  const bot = await post(url, { ...valid, website: 'spam.example' });
  assert.equal(bot.status, 200);
  assert.equal((await post(url, valid)).status, 201);
  const limited = await post(url, valid);
  assert.equal(limited.status, 429);
  assert.match((await limited.json()).message, /Too many/);
});
