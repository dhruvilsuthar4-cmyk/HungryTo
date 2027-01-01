<<<<<<< HEAD

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

=======
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production headers come from the web server or host (deploy/nginx.conf or public/_headers).
// The dev server needs one small inline script for React Fast Refresh, so 'unsafe-inline' is
// added to script-src for development only. The production build keeps scripts strict.
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
<<<<<<< HEAD
  "img-src 'self' data: https: blob:",
  "connect-src 'self' http://localhost:8000 https:",
=======
  "img-src 'self'",
  "connect-src 'self' http://localhost:8000",
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

<<<<<<< HEAD
const devCsp = CSP.replace(
  "script-src 'self'",
  "script-src 'self' 'unsafe-inline'"
);
=======
const devCsp = CSP.replace("script-src 'self'", "script-src 'self' 'unsafe-inline'");
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
<<<<<<< HEAD
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=()',
=======
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
};

export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD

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
=======
  server: { headers: { ...securityHeaders, 'Content-Security-Policy': devCsp } },
  preview: { headers: { ...securityHeaders, 'Content-Security-Policy': CSP } },
});
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
