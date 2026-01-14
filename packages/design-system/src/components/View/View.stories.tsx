import type { Meta, StoryObj } from '@storybook/react-vite';

import { View } from './View';

const meta = {
  title: 'View/View',
  component: View,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof View>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ViewExample: Story = {
  args: {},
};
