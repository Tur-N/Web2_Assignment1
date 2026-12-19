import http from 'node:http';
import { routeRequest } from './router.js';
import { sendError } from './utils.js';

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  const startTime = process.hrtime.bigint();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const durationMs = Math.round(Number(process.hrtime.bigint() - startTime) / 1e6);
    console.log(`[${timestamp}] ${req.method} ${req.url} ${res.statusCode} ${durationMs}ms`);
  });

  try {
    await routeRequest(req, res);
  } catch (err) {
    console.error('Unexpected server error:', err);
    if (!res.headersSent) {
      sendError(res, 500, 'Internal server error');
    } else if (!res.writableEnded) {
      res.end();
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
