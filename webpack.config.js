var webpack = require('webpack'),
  path = require('path'),
  fileSystem = require('fs-extra'),
  env = require('./utils/env'),
  CopyWebpackPlugin = require('copy-webpack-plugin'),
  HtmlWebpackPlugin = require('html-webpack-plugin'),
  TerserPlugin = require('terser-webpack-plugin');
var { CleanWebpackPlugin } = require('clean-webpack-plugin');

const ASSET_PATH = process.env.ASSET_PATH || '/';

var alias = {};

// load the secrets
var secretsPath = path.join(__dirname, 'secrets.' + env.NODE_ENV + '.js');

var fileExtensions = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'eot',
  'otf',
  'svg',
  'ttf',
  'woff',
  'woff2',
];

if (fileSystem.existsSync(secretsPath)) {
  alias['secrets'] = secretsPath;
}

var options = {
  mode: process.env.NODE_ENV || 'development',
  entry: {
    popup: path.join(__dirname, 'src', 'pages', 'Popup', 'index.jsx'),
    contentScript: path.join(__dirname, 'src', 'pages', 'Content', 'index.js'),
  },
  chromeExtensionBoilerplate: {
    notHotReload: ['contentScript'],
  },
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'build'),
    clean: true,
    publicPath: ASSET_PATH,
  },
  module: {
    rules: [
      {
        // CSS from node_modules
        test: /\.css$/,
        include: /node_modules/,
        use: ['style-loader', 'css-loader'],
      },
      {
        // CSS from the src directory
        test: /\.css$/,
        exclude: /node_modules/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: new RegExp('.(' + fileExtensions.join('|') + ')$'),
        type: 'asset/resource',
        exclude: /node_modules/,
      },
      {
        test: /\.html$/,
        loader: 'html-loader',
        exclude: /node_modules/,
        options: {
          sources: {
            // slds2.css is copied to build/ as a plain file; don't bundle it.
            urlFilter: (attribute, value) => !/slds2\.css$/.test(value),
          },
        },
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'source-map-loader',
          },
          {
            loader: require.resolve('babel-loader'),
          },
        ],
      },
    ],
  },
  resolve: {
    alias: alias,
    extensions: fileExtensions
      .map((extension) => '.' + extension)
      .concat(['.js', '.jsx', '.css']),
  },
  plugins: [
    new CleanWebpackPlugin({ verbose: false }),
    new webpack.ProgressPlugin(),
    // expose and write the allowed env vars on the compiled bundle
    new webpack.EnvironmentPlugin(['NODE_ENV']),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/manifest.json',
          to: path.join(__dirname, 'build'),
          force: true,
          transform: function (content, path) {
            // generates the manifest file using the package.json informations
            return Buffer.from(
              JSON.stringify({
                description: process.env.npm_package_description,
                version: process.env.npm_package_version,
                ...JSON.parse(content.toString()),
              })
            );
          },
        },
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        // Third-party licenses that must ship with the bundled assets.
        { from: 'THIRD_PARTY_NOTICES.md', to: path.join(__dirname, 'build', 'licenses') },
        // Icons in src/libs/icons come from @salesforce-ux/design-system (license vendored here).
        { from: 'licenses/slds-icons-CC-BY-ND-4.0.txt', to: path.join(__dirname, 'build', 'licenses') },
        { from: 'node_modules/@salesforce-ux/design-system-2/LICENSE.txt', to: path.join(__dirname, 'build', 'licenses', 'slds2-terms-of-use.txt') },
        ...['monoton', 'pacifico', 'permanent-marker', 'playfair-display', 'special-elite'].map((f) => ({
          from: `node_modules/@fontsource/${f}/LICENSE`,
          to: path.join(__dirname, 'build', 'licenses', `font-${f}-OFL.txt`),
        })),
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/assets/img/miljo16.png',
          to: path.join(__dirname, 'build', 'miljo16.png'),
          force: true,
        },
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/assets/img/miljo32.png',
          to: path.join(__dirname, 'build', 'miljo32.png'),
          force: true,
        },
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/assets/img/miljo48.png',
          to: path.join(__dirname, 'build', 'miljo48.png'),
          force: true,
        },
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/assets/img/miljo128.png',
          to: path.join(__dirname, 'build', 'miljo128.png'),
          force: true,
        },
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        // Badge fonts (OFL, via @fontsource) — latin subset, one weight each.
        // Keep in sync with FONTS in src/libs/theme.js.
        { from: 'node_modules/@fontsource/pacifico/files/pacifico-latin-400-normal.woff2', to: path.join(__dirname, 'build', 'fonts', '[name][ext]') },
        { from: 'node_modules/@fontsource/playfair-display/files/playfair-display-latin-700-italic.woff2', to: path.join(__dirname, 'build', 'fonts', '[name][ext]') },
        { from: 'node_modules/@fontsource/special-elite/files/special-elite-latin-400-normal.woff2', to: path.join(__dirname, 'build', 'fonts', '[name][ext]') },
        { from: 'node_modules/@fontsource/permanent-marker/files/permanent-marker-latin-400-normal.woff2', to: path.join(__dirname, 'build', 'fonts', '[name][ext]') },
        { from: 'node_modules/@fontsource/monoton/files/monoton-latin-400-normal.woff2', to: path.join(__dirname, 'build', 'fonts', '[name][ext]') },
      ],
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          // SLDS 2, Cosmos theme (structure + theme tokens in one file)
          from: 'node_modules/@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css',
          to: path.join(__dirname, 'build', 'slds2.css'),
          force: true,
        },
      ],
    }),
    new HtmlWebpackPlugin({
      template: path.join(__dirname, 'src', 'pages', 'Popup', 'index.html'),
      filename: 'popup.html',
      chunks: ['popup'],
      cache: false,
    }),
  ].filter(Boolean),
  infrastructureLogging: {
    level: 'info',
  },
};

if (env.NODE_ENV === 'development') {
  options.devtool = 'cheap-module-source-map';
} else {
  options.optimization = {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        extractComments: false,
      }),
    ],
  };
}

module.exports = options;
