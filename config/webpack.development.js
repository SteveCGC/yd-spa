const HtmlWebpackPlugin = require('html-webpack-plugin');
const port = 3000;
module.exports = {
    devServer: {
        port: port,
        static: {
            directory: resolve(__dirname, '../dist'),
        },
        hot: true,
        port,
        historyApiFallback: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            filename: 'index.html',
            favicon: resolve(__dirname, '../public/favicon.ico'),
            template: resolve(__dirname, '../src/dev-index.html'),
        }),
    ]
    
}