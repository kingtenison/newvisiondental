/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ['cloudinary'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ovcjagthpbeapizvjehv.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    qualities: [75, 90],
    // Prevent Next.js from optimizing remote images at huge resolutions
    // Cloudinary/Unsplash already serve optimized images
    minimumCacheTTL: 60 * 60 * 24,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async redirects() {
    return [
      {
        source: '/book',
        destination: 'https://newvisiondental.dentalkingsoftware.com/book/appointment',
        permanent: false,
      },
      {
        source: '/book/:path*',
        destination: 'https://newvisiondental.dentalkingsoftware.com/book/appointment',
        permanent: false,
      },
      {
        source: '/blog/importance-of-braces',
        destination: '/blog/how-much-do-braces-cost-ghana',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
