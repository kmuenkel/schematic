import type { Configuration } from 'webpack';
import CopyPlugin from 'copy-webpack-plugin';
import path from 'node:path';
import webpackConfig from './webpack.dev';

const copyPlugin = new CopyPlugin({
  patterns: [
    {
      from: 'public/assets',
      to: path.resolve(__dirname, '../.webpack/renderer/main_window'),
    },
  ],
});

webpackConfig.plugins ??= [];
webpackConfig.plugins.push(copyPlugin);

(webpackConfig as Configuration).optimization = { ...(webpackConfig?.optimization ?? {}), splitChunks: false };

export const rendererConfig = webpackConfig as Configuration;
