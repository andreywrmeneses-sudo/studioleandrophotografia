import type { NextConfig } from "next";

const supabase = process.env.VITE_SUPABASE_URL ? new URL(process.env.VITE_SUPABASE_URL).hostname : "*.supabase.co";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 exige a lista explícita de qualidades aceitas pelo otimizador.
    qualities: [70, 80, 90],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920, 2400],
    // fotos enviadas pelo painel ficam no Storage do Supabase
    remotePatterns: [{ protocol: "https", hostname: supabase, pathname: "/storage/v1/object/public/**" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
