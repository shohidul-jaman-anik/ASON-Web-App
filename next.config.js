const { withNextVideo } = require('next-video/process')

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['rental-home.nyc3.cdn.digitaloceanspaces.com'],
    },
};


module.exports = withNextVideo(nextConfig);
