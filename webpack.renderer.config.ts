import type { Configuration } from 'webpack';

import { rules } from './webpack.rules';
import { plugins } from './webpack.plugins';

rules.push({
  test: /\.css$/,
  use: [{ loader: 'style-loader' }, { loader: 'css-loader' }],
});

export const rendererConfig: Configuration = {
  module: {
    rules,
  },
  plugins,
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
  },
};

// export const rendererConfig: Configuration = {
//   output: {
//     library: { name: 'apollon', type: 'umd' },
//   },
//   module: {
//     rules: [
//       {
//         test: /\.tsx?$/,
//         exclude: /(node_modules|\.webpack)/,
//         use: {
//           loader: 'ts-loader',
//           options: {
//             transpileOnly: true,
//           },
//         },
//       },
//       {
//         test: /\.css$/,
//         use: [{ loader: 'style-loader' }, { loader: 'css-loader' }],
//       },
//     ],
//   },
//   plugins,
//   resolve: {
//     extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
//   },
// };