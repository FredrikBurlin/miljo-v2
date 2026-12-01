// Do this as the first thing so that any code reading it knows the right env.
process.env.BABEL_ENV = 'development';
process.env.NODE_ENV = 'development';
process.env.ASSET_PATH = '/';

var WebpackDevServer = require('webpack-dev-server'),
  webpack = require('webpack'),
  config = require('../webpack.config'),
  env = require('./env'),
  path = require('path');

// Remove HMR-related config for Chrome extensions (causes issues with content scripts)
delete config.chromeExtensionBoilerplate;

var compiler = webpack(config);

var server = new WebpackDevServer(
  {
    hot: false,
    liveReload: false,
    client: false,
    webSocketServer: false,
    host: 'localhost',
    port: env.PORT,
    static: {
      directory: path.join(__dirname, '../build'),
    },
    devMiddleware: {
      publicPath: `http://localhost:${env.PORT}/`,
      writeToDisk: true,
    },
  },
  compiler
);

(async () => {
  await server.start();
  console.log(`\nWebpack watching for changes...\nFiles written to: ${path.join(__dirname, '../build')}\n`);
})();
