const { withSentryConfig } = require('@sentry/nextjs')
const { buildContentSecurityPolicy } = require('./src/lib/csp')

/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    // Google Fonts are self-hosted via next/font (no CDN request at runtime).
    // 'unsafe-inline' for scripts/styles is required by Next.js hydration.
    // Quelle und Guard-Test: src/lib/csp.js + src/lib/csp.test.ts
    key: 'Content-Security-Policy',
    value: buildContentSecurityPolicy(process.env.NODE_ENV),
  },
]

const nextConfig = {
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Markdown-Fassung für KI-Assistenten: /faq.md oder dieselbe Adresse mit "Accept: text/markdown".
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/:pfad(.+)\\.md', destination: '/api/md/datei/:pfad' },
        {
          source: '/:pfad((?!api/|_next/|monitoring)[^.]*)',
          has: [{ type: 'header', key: 'accept', value: '.*text/markdown(?!\\s*;\\s*q=0).*' }],
          missing: [{ type: 'query', key: 'html' }],
          destination: '/api/md/accept/:pfad',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  async redirects() {
    return [
      // Solange /wirkungsmessung passwortgeschützt ist, nicht dorthin weiterleiten (sonst 401).
      { source: '/aktuelles/wirkungsbericht-skills-up', destination: '/aktuelles', permanent: false },
      // Lernziele-Seite am 16.12.2026 entfernt; die Lehrplan-Zuordnung ersetzt sie
      { source: '/lernziele', destination: '/lehrplan-mapping', permanent: true },
      {
        // Vercel-Deployment-URL ist sonst als Duplikat der Domain indexierbar
        source: '/:path*',
        has: [{ type: 'host', value: 'digitale-zukunftsbildung.vercel.app' }],
        destination: 'https://www.digitale-zukunftsbildung.eu/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = withSentryConfig(nextConfig, {
  org: 'sustainista-gmbh',
  project: 'digitale-zukunftsbildung',
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: true,
  widenClientFileUpload: true,
  hideSourceMaps: true,
})
