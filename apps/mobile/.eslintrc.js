module.exports = {
  extends: ['expo'],
  plugins: ['react-native'],
  rules: {
    'react-native/no-unused-styles': 'warn',
    'react-native/no-inline-styles': 'warn',
    'react-native/no-color-literals': 'warn',
  },
  ignorePatterns: ['/dist/*', '/node_modules/*'],
};

