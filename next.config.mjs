/** @type {import('next').NextConfig} */
const nextConfig = {
     async redirects() {
    return [
      { source: '/contact', destination: '/support', permanent: true },
    ];
  },
  experimental: {
    cacheComponents: true,
  },
};

export default nextConfig;
