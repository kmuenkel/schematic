import type { Configuration } from 'webpack';
import CopyPlugin from 'copy-webpack-plugin';
import path from 'node:path';
import webpackConfig from './webpack/webpack.prod';

webpackConfig.plugins.push(
  new CopyPlugin({
    patterns: [
      {
        from: 'public/assets',
        to: path.resolve(__dirname, './.webpack/renderer/main_window'),
      },
    ],
  }),
);

export const rendererConfig: Configuration = webpackConfig as Configuration;
