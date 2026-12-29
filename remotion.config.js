const { Config } = require('@remotion/cli/config');

Config.overrideWebpackConfig((config) => ({
  ...config,
  module: {
    ...config.module,
    rules: [...(config.module?.rules ?? []), { test: /\.geojson$/, type: 'json' }],
  },
}));
