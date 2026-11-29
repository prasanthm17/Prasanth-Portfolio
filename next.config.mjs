/** @type {import('next').NextConfig} */
const nextConfig = {
  // Development is opened from both localhost and 127.0.0.1 (and from the LAN
  // when testing on a phone); without this Next warns on every /_next/ request.
  allowedDevOrigins: ["localhost", "127.0.0.1"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mir-s3-cdn-cf.behance.net"
      }
    ]
  }
};

export default nextConfig;
