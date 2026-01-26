import type { Meta, StoryObj } from '@storybook/react-vite';

import { ListItem } from './ListItem';

const meta = {
  title: 'ListItem/ListItem',
  component: ListItem,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ListItemExample: Story = {
  args: {
    children: (
      <ListItem.Item left="Left" right="right">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </ListItem.Item>
    ),
  },
};

export const ListItemShapeDefault: Story = {
  args: {
    children: (
      <ListItem.Item left="Left">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </ListItem.Item>
    ),
    shape: 'default',
  },
};

export const ListItemVariantPrimary: Story = {
  args: {
    children: (
      <ListItem.Item variant="primary" left="Left">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </ListItem.Item>
    ),
  },
};

export const ListItemVariantMuted: Story = {
  args: {
    children: (
      <ListItem.Item variant="muted" left="Left">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </ListItem.Item>
    ),
  },
};

export const ListItemVariantSubtle: Story = {
  args: {
    children: (
      <ListItem.Item variant="subtle" left="Left">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </ListItem.Item>
    ),
  },
};
