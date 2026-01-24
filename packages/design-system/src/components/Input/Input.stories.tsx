import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './Input';

const meta = {
  title: 'Input/Input',
  component: Input,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InputExample: Story = {
  args: {},
};

export const InputWithValue: Story = {
  args: {
    value: 'Input',
  },
};

export const InputWithPlaceholder: Story = {
  args: {
    placeholder: 'Input',
  },
};

export const InputWithSuccess: Story = {
  args: {
    value: 'Input',
    status: 'success',
  },
};

export const InputWithError: Story = {
  args: {
    value: 'Input',
    status: 'error',
  },
};
