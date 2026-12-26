import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { serviceOptions, validateContact } from '../src/validation.js';

const MAX_BODY = 16_384;

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error('Your message is too long.'), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Object.assign(new Error('Please send a valid message.'), { status: 400 }); }
}

export function createContactMiddleware({ storagePath = process.env.LEAD_STORAGE_PATH || 'data/leads.jsonl', webhookUrl = process.env.LEAD_WEBHOOK_URL || '', rateLimit = 8, now = Date.now } = {}) {
  const requests = new Map();
  return async (req, res, next = () => {}) => {
    const pathname = (req.url || '').split('?')[0];
    if (pathname !== '/api/contact') return next();
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return send(res, 405, { success: false, message: 'Please use POST to send a message.' });
    }
    if (!(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return send(res, 415, { success: false, message: 'Please send your message as JSON.' });
    try {
      const values = await readBody(req);
      if (!values || typeof values !== 'object' || Array.isArray(values)) return send(res, 400, { success: false, message: 'Please send a valid message.' });
      if (typeof values.website === 'string' && values.website.trim()) return send(res, 200, { success: true });
      const clean = Object.fromEntries(['name', 'email', 'business', 'service', 'message'].map((key) => [key, typeof values[key] === 'string' ? values[key].trim() : '']));
      const errors = validateContact(clean);
      if (clean.service && !serviceOptions.includes(clean.service)) errors.service = 'Please choose one of the available services.';
      if (Object.keys(errors).length) return send(res, 400, { success: false, message: 'Please check the highlighted fields.', errors });
      const ip = (req.socket?.remoteAddress || 'unknown').replace(/^::ffff:/, '');
      const timestamp = now();
      for (const [key, entry] of requests) if (timestamp - entry.start >= 15 * 60 * 1000) requests.delete(key);
      const rate = requests.get(ip) || { start: timestamp, count: 0 };
      if (rate.count >= rateLimit) return send(res, 429, { success: false, message: 'Too many messages. Please wait a little or email us directly.' });
      rate.count += 1;
      requests.set(ip, rate);
      const lead = { id: randomUUID(), receivedAt: new Date(timestamp).toISOString(), ...clean };
      await mkdir(path.dirname(storagePath), { recursive: true });
      await appendFile(storagePath, `${JSON.stringify(lead)}\n`, { encoding: 'utf8', mode: 0o600 });
      if (webhookUrl) {
        try {
          const webhook = await fetch(webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), signal: AbortSignal.timeout(5000) });
          if (!webhook.ok) console.error(`Lead webhook failed (${webhook.status}) for ${lead.id}`);
        } catch (error) { console.error(`Lead webhook failed for ${lead.id}: ${error.message}`); }
      }
      return send(res, 201, { success: true, id: lead.id });
    } catch (error) {
      if (error.status) return send(res, error.status, { success: false, message: error.message });
      console.error('Could not save contact message:', error.message);
      return send(res, 500, { success: false, message: 'We couldn’t send your message. Please try again or email us directly.' });
    }
  };
}
