const path = require('path');

/** @type {import('next').NextConfig} */
module.exports = {
  compiler: { styledComponents: true },
  poweredByHeader: false,
  // Compile workspace packages (packages/**) that live outside the app folder.
  experimental: { externalDir: true },
  outputFileTracingRoot: path.join(__dirname, '../../'),
  webpack: (config) => {
    config.experiments = { ...config.experiments, topLevelAwait: true };
    return config;
  },
};
