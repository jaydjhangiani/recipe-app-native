const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Add proxy configuration for development
config.server = {
  ...config.server,
  proxy: {
    "/api": {
      target: "http://localhost:5001",
      changeOrigin: true,
    },
  },
};

module.exports = config;

