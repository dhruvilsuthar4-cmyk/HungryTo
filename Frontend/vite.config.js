import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production headers come from the web server or host (deploy/nginx.conf or public/_headers).
// The dev server needs one small inline script for React Fast Refresh, so 'unsafe-inline' is
// added to script-src for development only. The production build keeps scripts strict.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self'",
  "connect-src 'self' http://localhost:8000",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const devCsp = CSP.replace("script-src 'self'", "script-src 'self' 'unsafe-inline'");

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

export default defineConfig({
  plugins: [react()],
  server: { headers: { ...securityHeaders, 'Content-Security-Policy': devCsp } },
  preview: { headers: { ...securityHeaders, 'Content-Security-Policy': CSP } },
});