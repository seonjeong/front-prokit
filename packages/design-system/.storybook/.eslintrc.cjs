const path = require('path');

module.exports = {
  parserOptions: {
    project: [
      './tsconfig.json', // Storybook 전용 tsconfig
    ],
    tsconfigRootDir: path.resolve(__dirname, '../'),
  },
};
