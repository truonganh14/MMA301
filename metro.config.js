const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Thêm dòng này để Expo nhận diện file .wasm
config.resolver.assetExts.push('wasm');

module.exports = config;