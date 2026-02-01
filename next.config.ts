import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img-s1.onedio.com" },
      { protocol: "https", hostname: "img-s2.onedio.com" },
      { protocol: "https", hostname: "img-s3.onedio.com" },
      { protocol: "https", hostname: "img-s4.onedio.com" },
      { protocol: "https", hostname: "img-s5.onedio.com" },
      { protocol: "https", hostname: "img-s6.onedio.com" },
    ],
  },
};

export default nextConfig;
