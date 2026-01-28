import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '@design-system/components/Icon';

import { ButtonLink } from './ButtonLink';

const meta = {
  title: 'ButtonLink/ButtonLink',
  component: ButtonLink,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ButtonLinkExample: Story = {
  args: {
    children: 'ButtonLink',
  },
};

export const ButtonLinkStrong: Story = {
  args: {
    children: 'ButtonLink',
    strong: true,
  },
};

export const ButtonLinkVariantPrimary: Story = {
  args: {
    children: 'ButtonLink',
    variant: 'primary',
  },
};

export const ButtonLinkSizeSmall: Story = {
  args: {
    children: 'ButtonLink',
    size: 'small',
  },
};

export const ButtonLinkIcon: Story = {
  args: {
    children: (
      <>
        <Icon icon="edit" />
        ButtonLink
      </>
    ),
    strong: true,
  },
};
