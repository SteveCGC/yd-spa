const resolve = require('path').resolve;

const argv = require('yargs-parser')(process.argv.slice(2))

const merge = require('webpack-merge');

module.exports = {
  entry: './src/index.tsx',
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'swc-loader',
        },
      },
    ],
  },
}