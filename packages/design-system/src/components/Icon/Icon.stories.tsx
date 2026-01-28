import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from './Icon';

const meta = {
  title: 'Icon/Icon',
  component: Icon,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IconEdit: Story = {
  args: {
    icon: 'edit',
  },
};

export const IconTrash: Story = {
  args: {
    icon: 'trash',
  },
};

export const IconCheck: Story = {
  args: {
    icon: 'check',
  },
};

export const IconReverse: Story = {
  args: {
    icon: 'edit',
    reverse: true,
  },
  render: (props) => {
    return (
      <div style={{ background: 'pink' }}>
        <Icon {...props} />
      </div>
    );
  },
};
