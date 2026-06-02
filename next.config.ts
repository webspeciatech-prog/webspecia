import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  allowedDevOrigins: ['*.lhr.life', '*.loca.lt', '*.ngrok-free.app', '*.ngrok-free.dev', '*.ngrok.io'],
};

export default nextConfig;
