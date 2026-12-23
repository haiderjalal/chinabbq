/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true, // gzip (and brotli on Vercel) for HTML, JS, CSS and JSON
  poweredByHeader: false,
  async headers() {
    // Photos and models change rarely: cache them in the browser for a day, then revalidate in the background.
    const longCache = { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' };
    return [
      { source: '/menu/:path*', headers: [longCache] },
      { source: '/gallery/:path*', headers: [longCache] },
      { source: '/models/:path*', headers: [longCache] },
      { source: '/logo/:path*', headers: [longCache] },
    ];
  },
};

export default nextConfig;
