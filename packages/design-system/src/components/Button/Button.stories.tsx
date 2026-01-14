import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';

const meta = {
  title: 'Button/Button',
  component: Button,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// as
export const ButtonExampleButton: Story = {
  args: {
    children: 'Button',
    className: 'test',
  },
};

export const ButtonExampleA: Story = {
  args: {
    as: 'a',
    children: 'Button',
  },
};

// shape
export const DefaultExample: Story = {
  args: {
    children: 'Button',
    shape: 'default',
  },
};

// variant
export const PrimaryExample: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};

export const SecondaryExample: Story = {
  args: {
    children: 'Button',
    variant: 'secondary',
  },
};

export const TertiaryExample: Story = {
  args: {
    children: 'Button',
    variant: 'tertiary',
  },
};
