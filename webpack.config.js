import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import nodeExternals from 'webpack-node-externals';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
  entry: './src/server.ts',
  target: 'node22',
  mode: 'production',
  output: {
    path: resolve(__dirname, 'dist'),
    filename: 'server.js',
    module: true,
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  externals: [
    nodeExternals(),
  ],
  module: {
    rules: [
      {
        test: /\.ts$/,
        type: 'javascript/auto',
        use: { loader: 'ts-loader' },
        exclude: /node_modules/,
      },
    ],
  },
  experiments: {
    outputModule: true,
    topLevelAwait: true,
  },
};
