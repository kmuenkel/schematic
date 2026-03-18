import type { Configuration } from 'webpack';

import { rules } from './webpack.rules';
import { plugins } from './webpack.plugins';

export const preloadConfig: Configuration = {
  target: 'electron-preload',
  module: {
    rules,
  },
  plugins,
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.json'],
  },
  node: {
    __dirname: true,
    __filename: true,
  },
  externals: {
    path: 'commonjs path',
    os: 'commonjs os',
    crypto: 'commonjs crypto',
    fs: 'commonjs fs',
    'fs/promises': 'commonjs fs/promises',
  },
};