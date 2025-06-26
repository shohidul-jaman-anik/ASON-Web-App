const { withNextVideo } = require('next-video/process')

/** @type {import('next').NextConfig} */
const nextConfig = {
    // images: {
    //     domains: ['rental-home.nyc3.cdn.digitaloceanspaces.com'],
    // },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**",
            },
            {
                protocol: "http",
                hostname: "**",
            },
        ],
    },
    eslint: {
        ignoreDuringBuilds: true, // Optional: ignore ESLint errors during builds
    },
};


module.exports = withNextVideo(nextConfig);






// const { withNextVideo } = require('next-video/process');

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     domains: [
//       'rental-home.nyc3.cdn.digitaloceanspaces.com',
//       // Add other image domains if needed
//     ],
//     formats: ['image/avif', 'image/webp'], // Modern image formats
//     minimumCacheTTL: 604800, // 7 days cache
//   },
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   // Security headers (optional but recommended)
//   async headers() {
//     return [
//       {
//         source: '/(.*)',
//         headers: [
//           {
//             key: 'X-Content-Type-Options',
//             value: 'nosniff'
//           },
//           {
//             key: 'X-Frame-Options',
//             value: 'SAMEORIGIN'
//           }
//         ],
//       },
//     ];
//   },
//   // Environment variable configuration
//   env: {
//     NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
//   },
// };

// module.exports = withNextVideo(nextConfig);