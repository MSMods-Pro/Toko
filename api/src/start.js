import app from './server.js';

const PORT = Number(process.env.PORT || process.env.TOKO_API_PORT || 8099);
const HOST = process.env.TOKO_API_HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`[toko-api] listening on http://${HOST}:${PORT}/api/v3`);
  console.log('[toko-api] health: /api/v3/health');
});
