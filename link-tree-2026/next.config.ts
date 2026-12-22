import type { NextConfig } from "next";

// The K2 link hub lives on K2's own domain now. Old kkvasan.ca/k2 links
// (bios, QR codes) keep working through this redirect.
const K2_LINKS = "https://www.k2digitalmedia.ca/links";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/k2", destination: K2_LINKS, permanent: true },
      { source: "/k2/:path*", destination: K2_LINKS, permanent: true },
    ];
  },
};

export default nextConfig;
