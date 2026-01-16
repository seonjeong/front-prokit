import type { Meta, StoryObj } from '@storybook/react-vite';

import { Text } from './Text';

const meta = {
  title: 'Text/Text',
  component: Text,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextExample: Story = {
  args: {
    children:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis quos accusamus maiores esse. Recusandae nobis a exercitationem voluptatibus sed nihil quae blanditiis! Debitis veritatis aperiam libero. Necessitatibus ea eligendi officiis?',
  },
};

export const VariantInfo: Story = {
  args: {
    children:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis quos accusamus maiores esse. Recusandae nobis a exercitationem voluptatibus sed nihil quae blanditiis! Debitis veritatis aperiam libero. Necessitatibus ea eligendi officiis?',
    variant: 'info',
  },
};

export const VariantSuccess: Story = {
  args: {
    children:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis quos accusamus maiores esse. Recusandae nobis a exercitationem voluptatibus sed nihil quae blanditiis! Debitis veritatis aperiam libero. Necessitatibus ea eligendi officiis?',
    variant: 'success',
  },
};

export const VariantError: Story = {
  args: {
    children:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis quos accusamus maiores esse. Recusandae nobis a exercitationem voluptatibus sed nihil quae blanditiis! Debitis veritatis aperiam libero. Necessitatibus ea eligendi officiis?',
    variant: 'error',
  },
};
