const { composePlugins, withNx } = require('@nx/next');

/** @type {import('@nx/next/plugins/with-nx').WithNxOptions} */
const nextConfig = {
  nx: {},
  compiler: { styledComponents: true },
  poweredByHeader: false,
  webpack: (config) => {
    config.experiments = { ...config.experiments, topLevelAwait: true };
    return config;
  },
  publicRuntimeConfig: {
    BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL,
    CONFIGURATION: process.env.CONFIGURATION,
    CACHE_TIME: process.env.CACHE_TIME,
  },
};

module.exports = composePlugins(withNx)(nextConfig);
