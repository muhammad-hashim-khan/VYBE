import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@vybe/shared-types',
    '@vybe/api-client',
    '@vybe/validation',
    '@vybe/design-tokens',
    '@vybe/business-logic',
  ],
};

export default nextConfig;
