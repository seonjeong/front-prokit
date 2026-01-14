import type { StorybookConfig } from '@storybook/react-vite';

import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import checker from 'vite-plugin-checker';

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    getAbsolutePath('@chromatic-com/storybook'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-vitest'),
  ],
  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },
  viteFinal: async (config, { configType }) => {
    config.plugins = config.plugins ?? [];

    config.resolve = config.resolve ?? {};
    config.resolve.alias ??= [];

    const root = path.resolve(__dirname, '..'); // packages/design-system

    config.resolve.alias = [
      // 🔴 utils 먼저 + regex
      {
        find: /^@design-system\/utils\/(.*)$/,
        replacement: path.join(root, 'src/utils/$1'),
      },
      // 🔵 components
      {
        find: /^@design-system\/(.*)$/,
        replacement: path.join(root, 'src/components/$1'),
      },
    ];

    config.plugins.push(
      checker({
        typescript: {
          tsconfigPath: path.resolve(__dirname, '../tsconfig.json'),
        },
        eslint: {
          lintCommand: 'eslint "src/**/*.{ts,tsx}" --max-warnings=0',
        },
      }),
    );

    return config;
  },
};
export default config;
