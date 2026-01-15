import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from './Checkbox';

const meta = {
  title: 'Checkbox/Checkbox',
  component: Checkbox,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CheckboxExample: Story = {
  args: {
    id: 'CheckboxExample',
    label: 'Checkbox',
  },
};

export const CheckboxChecked: Story = {
  args: {
    id: 'CheckboxChecked',
    label: 'Checkbox',
    checked: true,
  },
};

export const CheckboxNoLabel: Story = {
  args: {
    id: 'CheckboxNoLabel',
  },
};
