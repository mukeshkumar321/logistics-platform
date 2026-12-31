const path = require('path');

/** @type {import('next').NextConfig} */
module.exports = {
  compiler: { styledComponents: true },
  poweredByHeader: false,
  // Compile workspace packages (packages/**) that live outside the app folder.
  experimental: { externalDir: true },
  // Make these available to browser code too (used to build links when the portal is served under a path prefix).
  env: {
    PATH_BASED: process.env.PATH_BASED ?? 'false',
    PATH_BASED_PREFIX: process.env.PATH_BASED_PREFIX ?? '',
  },
  outputFileTracingRoot: path.join(__dirname, '../../'),
  webpack: (config) => {
    config.experiments = { ...config.experiments, topLevelAwait: true };
    return config;
  },
};
