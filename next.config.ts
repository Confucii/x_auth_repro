import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  env: {
    SUPABASE_URL: 'URL',
    SUPABASE_PUBLISHABLE_KEY: 'publishable_key'
  }
};

export default nextConfig;
