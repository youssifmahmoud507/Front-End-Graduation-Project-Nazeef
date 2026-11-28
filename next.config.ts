import type { NextConfig } from 'next'

// لازم يطابق الافتراضي في src/app/lib/backend-url.ts
const DEFAULT_BACKEND_ORIGIN =
  process.env.NODE_ENV === 'production'
    ? 'https://basel-ahmed-nazeef.hf.space'
    : 'http://localhost:5021'

const BACKEND_ORIGIN = (
  process.env.NEXT_PUBLIC_NDEEF_BACKEND_URL ??
  process.env.NDEEF_BACKEND_URL ??
  DEFAULT_BACKEND_ORIGIN
).replace(/\/+$/, '')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=(self)' },
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // الـ build بيفشل عند أخطاء TypeScript. لو محتاج تتخطاها مؤقتاً: NEXT_IGNORE_BUILD_ERRORS=true
  // الـ ESLint بيتشغّل لوحده بـ `npm run lint` (مش جزء من الـ build).
  typescript: {
    ignoreBuildErrors: process.env.NEXT_IGNORE_BUILD_ERRORS === 'true',
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: `${BACKEND_ORIGIN}/api/:path*`,
      },
    ]
  },
}

export default nextConfig
