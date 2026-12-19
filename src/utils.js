export function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    ...extraHeaders,
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

export function sendError(res, statusCode, message, details = null, extraHeaders = {}) {
  const errorObj = {
    status: statusCode,
    message
  };
  if (Array.isArray(details) && details.length > 0) {
    errorObj.details = details;
  }
  sendJson(res, statusCode, { error: errorObj }, extraHeaders);
}

export async function parseBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();

  if (!raw) {
    const err = new Error('Request body must be a valid JSON object');
    err.statusCode = 400;
    throw err;
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const err = new Error('Malformed JSON in request body');
    err.statusCode = 400;
    throw err;
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    const err = new Error('Request body must be a JSON object');
    err.statusCode = 400;
    throw err;
  }

  return parsed;
}
