import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/dkhsnhjrh/**" },
      // Placeholder imagery borrowed from the reference storefront; drop these with the placeholders.
      { protocol: "https", hostname: "d116dz6qy5a9nd.cloudfront.net" },
      { protocol: "https", hostname: "www.shopkshm.com", pathname: "/assets/**" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "kshm-bucket-dev.s3.ap-south-1.amazonaws.com" },
    ],
  },
};

export default nextConfig;
