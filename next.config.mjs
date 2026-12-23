/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async redirects() {
    // Duplicate landing pages merged into the main tools (December 2026).
    return [
      ['/government-salary-calculator-2026', '/salary/bps-salary-calculator'],
      ['/pension-calculator-pakistan', '/salary/pension-calculator'],
      ['/electricity-bill-calculator-lesco', '/electricity/electricity-bill-calculator'],
      ['/fuel-cost-calculator-pakistan', '/vehicles/fuel-cost-calculator'],
      ['/gold-rate-calculator-pakistan', '/data-tools/gold-price-calculator'],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
