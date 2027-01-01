// Makes the web app work offline. Every build lists its files with their version, so there
// is no cache number to change by hand.
module.exports = {
  globDirectory: 'dist/',
  globPatterns: ['**/*.{html,js,css,ttf,png,svg,ico,webmanifest}'],
  // Expo puts the fonts in assets/node_modules, which Workbox ignores by default.
  globIgnores: [],
  swDest: 'dist/sw.js',
  sourcemap: false,
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  ignoreURLParametersMatching: [/.*/],
}
