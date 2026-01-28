import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from '@design-system/components/Input';
import { ButtonLink } from '@design-system/components/ButtonLink';

import { InputField } from './InputField';

const meta = {
  title: 'InputField/InputField',
  component: InputField,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InputFieldAdormentEnd: Story = {
  args: {
    children: (
      <>
        <Input />
        <InputField.Adorment position="end">
          <ButtonLink>Button Link</ButtonLink>
        </InputField.Adorment>
      </>
    ),
  },
};

export const InputFieldAdormentStart: Story = {
  args: {
    children: (
      <>
        <InputField.Adorment position="start">
          <ButtonLink>Button Link</ButtonLink>
        </InputField.Adorment>
        <Input />
      </>
    ),
  },
};
