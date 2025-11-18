/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],

    // Allow SVG images
    dangerouslyAllowSVG: true,

    // Fix quality warning
    qualities: [75, 100],
  },
};

module.exports = nextConfig;
