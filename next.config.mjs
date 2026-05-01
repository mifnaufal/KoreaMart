import nextPWA from "next-pwa";

const apiBaseUrl =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api.vadr.my.id/halalmart";

const withPWA = nextPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/products",
        destination: `${apiBaseUrl}/products.php`,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.vadr.my.id",
      },
    ],
  },
};

export default withPWA(nextConfig);
