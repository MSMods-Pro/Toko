// Vercel's Express framework entry point. Vercel owns the request listener.
import express from 'express';
import app from './api/src/server.js';

if (typeof app !== 'function') {
  throw new TypeError('Toko API did not export an Express application');
}

// Keep the Express import explicit for Vercel framework detection.
void express;
export default app;
