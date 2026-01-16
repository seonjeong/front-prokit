import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from '@design-system/components/Input';
import { FormGroup } from './FormGroup';

const meta = {
  title: 'FormGroup/FormGroup',
  component: FormGroup,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof FormGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FormGroupExample: Story = {
  args: {
    title: <FormGroup.Title>Title</FormGroup.Title>,
    children: <Input />,
    right: 'Right',
    bottom: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. ',
  },
};

export const FormGroupTitleRight: Story = {
  args: {
    title: <FormGroup.Title right="Title Right">Title</FormGroup.Title>,
    children: <Input />,
    right: 'Right',
    bottom: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. ',
  },
};
