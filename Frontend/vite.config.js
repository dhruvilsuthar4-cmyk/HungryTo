import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Content Security Policy
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https: blob:",
  "connect-src 'self' http://localhost:8000 https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

// Development CSP (React Fast Refresh)
const devCsp = CSP.replace(
  "script-src 'self'",
  "script-src 'self' 'unsafe-inline'"
);

// Security headers
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=()',
};

// Vite configuration
export default defineConfig({
  plugins: [react()],

  server: {
    headers: {
      ...securityHeaders,
      'Content-Security-Policy': devCsp,
    },
  },

  preview: {
    headers: {
      ...securityHeaders,
      'Content-Security-Policy': CSP,
    },
  },
});