import crypto from 'node:crypto';
import { readAll, writeAll } from './storage.js';
import { validateEvent } from './validate.js';
import { sendJson, sendError, parseBody } from './utils.js';

export async function getApiInfo(req, res) {
  sendJson(res, 200, {
    fullName: 'Nurakhmet Turarbek',
    group: '2531',
    studentId: '254795',
    variant: 5,
    resource: 'events',
    endpoints: [
      { method: 'GET', path: '/', description: 'API metadata and available endpoints' },
      { method: 'GET', path: '/api/events', description: 'List all events (optional ?city=<value> filter)' },
      { method: 'GET', path: '/api/events/:id', description: 'Get a single event by ID' },
      { method: 'POST', path: '/api/events', description: 'Create a new event' },
      { method: 'PUT', path: '/api/events/:id', description: 'Replace an existing event' },
      { method: 'PATCH', path: '/api/events/:id', description: 'Partially update an existing event' },
      { method: 'DELETE', path: '/api/events/:id', description: 'Delete an event by ID' }
    ]
  });
}

export async function listEvents(req, res, { url }) {
  const events = await readAll();
  const cityParam = url.searchParams.get('city');

  let filtered = events;
  if (cityParam !== null && cityParam.trim() !== '') {
    const target = cityParam.trim().toLowerCase();
    filtered = events.filter(
      (event) => typeof event.city === 'string' && event.city.toLowerCase() === target
    );
  }

  sendJson(res, 200, {
    count: filtered.length,
    data: filtered
  });
}

export async function getEventById(req, res, { id }) {
  const events = await readAll();
  const event = events.find((item) => item.id === id);

  if (!event) {
    return sendError(res, 404, `Event with id '${id}' not found`);
  }

  sendJson(res, 200, { data: event });
}

export async function createEvent(req, res) {
  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, err.statusCode || 400, err.message);
  }

  const { errors, sanitized } = validateEvent(body, { isPartial: false });
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const newEvent = {
    id: crypto.randomUUID(),
    title: sanitized.title,
    city: sanitized.city,
    date: sanitized.date,
    ...(sanitized.capacity !== undefined ? { capacity: sanitized.capacity } : {}),
    createdAt: now,
    updatedAt: now
  };

  const events = await readAll();
  events.push(newEvent);
  await writeAll(events);

  sendJson(
    res,
    201,
    { data: newEvent },
    { Location: `/api/events/${newEvent.id}` }
  );
}

export async function replaceEvent(req, res, { id }) {
  const events = await readAll();
  const index = events.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendError(res, 404, `Event with id '${id}' not found`);
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, err.statusCode || 400, err.message);
  }

  const { errors, sanitized } = validateEvent(body, { isPartial: false });
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = events[index];
  const replacedEvent = {
    id: existing.id,
    title: sanitized.title,
    city: sanitized.city,
    date: sanitized.date,
    ...(sanitized.capacity !== undefined ? { capacity: sanitized.capacity } : {}),
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };

  events[index] = replacedEvent;
  await writeAll(events);

  sendJson(res, 200, { data: replacedEvent });
}

export async function updateEvent(req, res, { id }) {
  const events = await readAll();
  const index = events.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendError(res, 404, `Event with id '${id}' not found`);
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, err.statusCode || 400, err.message);
  }

  const { errors, sanitized } = validateEvent(body, { isPartial: true });
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = events[index];
  const updatedEvent = {
    ...existing,
    ...sanitized,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };

  events[index] = updatedEvent;
  await writeAll(events);

  sendJson(res, 200, { data: updatedEvent });
}

export async function deleteEvent(req, res, { id }) {
  const events = await readAll();
  const index = events.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendError(res, 404, `Event with id '${id}' not found`);
  }

  events.splice(index, 1);
  await writeAll(events);

  res.writeHead(204);
  res.end();
}
