import type { NextConfig } from 'next';

import securityHeaders from './lib/security-headers.json';

const nextConfig: NextConfig = {
  // Every page is static, so Cloudflare Workers serves the exported files as plain assets.
  output: 'export',
  allowedDevOrigins: ['127.0.0.1'],
  // Next ignores headers() for a static export. Production headers come from out/_headers
  // (scripts/write-headers.mjs, same registry); this keeps them on the dev server so check:routes still sees them.
  ...(process.env.NODE_ENV === 'development'
    ? {
        async headers() {
          return [
            {
              source: '/:path*',
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
