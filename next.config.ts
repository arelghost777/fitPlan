import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.0.102','192.168.0.103','192.168.0.102:3000', '192.168.0.103:3000', '*.ngrok-free.app'],
};

export default nextConfig;
