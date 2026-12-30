import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El blog se retiró; los enlaces viejos llevan al inicio.
  async redirects() {
    return [{ source: "/blog/:path*", destination: "/", permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
