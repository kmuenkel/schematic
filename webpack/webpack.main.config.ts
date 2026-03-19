import type { Configuration } from 'webpack';
import CopyPlugin from 'copy-webpack-plugin';
import { PROMPT_TEMPLATES_DIR, PROMPT_TEMPLATES_SRC } from '../main/constants';

import { rules } from './webpack.rules';
import { plugins } from './webpack.plugins';

export const mainConfig: Configuration = {
  /**
   * This is the main entry point for your application, it's the first file
   * that runs in the main process.
   */
  devtool: process.env.NODE_ENV === 'production' ? 'nosources-source-map' : 'source-map',
  entry: './electron/index.ts',
  // Put your normal webpack config below here
  module: {
    rules,
  },
  plugins: [
    ...plugins,
    new CopyPlugin({
      patterns: [{ from: PROMPT_TEMPLATES_SRC, to: PROMPT_TEMPLATES_DIR }],
    }),
  ],
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.json'],
  },
  node: {
    __dirname: true,
    __filename: true,
  },
};
