import {
  getApiInfo,
  listEvents,
  getEventById,
  createEvent,
  replaceEvent,
  updateEvent,
  deleteEvent
} from './handlers.js';
import { sendError } from './utils.js';

export async function routeRequest(req, res) {
  let parsedUrl;
  try {
    parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  } catch {
    return sendError(res, 400, 'Invalid request URL');
  }

  const pathname = parsedUrl.pathname;
  const method = (req.method || '').toUpperCase();

  if (pathname === '/') {
    if (method !== 'GET') {
      return sendError(res, 405, `Method ${method} not allowed on /`, null, {
        Allow: 'GET'
      });
    }
    return await getApiInfo(req, res);
  }

  if (pathname === '/api/events') {
    if (method === 'GET') {
      return await listEvents(req, res, { url: parsedUrl });
    }
    if (method === 'POST') {
      return await createEvent(req, res);
    }
    return sendError(res, 405, `Method ${method} not allowed on /api/events`, null, {
      Allow: 'GET, POST'
    });
  }

  if (pathname.startsWith('/api/events/')) {
    const rawId = pathname.slice('/api/events/'.length);

    if (!rawId || rawId.includes('/')) {
      return sendError(res, 404, 'Route not found');
    }

    let id;
    try {
      id = decodeURIComponent(rawId);
    } catch {
      return sendError(res, 404, 'Route not found');
    }

    if (method === 'GET') {
      return await getEventById(req, res, { id });
    }
    if (method === 'PUT') {
      return await replaceEvent(req, res, { id });
    }
    if (method === 'PATCH') {
      return await updateEvent(req, res, { id });
    }
    if (method === 'DELETE') {
      return await deleteEvent(req, res, { id });
    }

    return sendError(res, 405, `Method ${method} not allowed on /api/events/:id`, null, {
      Allow: 'GET, PUT, PATCH, DELETE'
    });
  }

  return sendError(res, 404, 'Route not found');
}
