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
  },
};

export const CheckboxChecked: Story = {
  args: {
    id: 'CheckboxChecked',
    checked: true,
  },
};

export const CheckboxLabelRight: Story = {
  args: {
    id: 'CheckboxLabelRight',
    label: 'Checkbox',
    labelPosition: 'right',
  },
};

export const CheckboxLabelLeft: Story = {
  args: {
    id: 'CheckboxLabelLeft',
    label: 'Checkbox',
    labelPosition: 'left',
  },
};

// size
export const CheckboxSizeSmall: Story = {
  args: {
    id: 'CheckboxSizeSmall',
    size: 'small',
  },
};

export const CheckboxSizeSmallChecked: Story = {
  args: {
    id: 'CheckboxSizeSmall',
    size: 'small',
    checked: true,
  },
};

// variant
export const CheckboxVariantReverse: Story = {
  args: {
    id: 'CheckboxVariantReverse',
    variant: 'reverse',
  },
  render: (props) => {
    return (
      <div style={{ background: 'pink' }}>
        <Checkbox {...props} />
      </div>
    );
  },
};

export const CheckboxVariantReverseChecked: Story = {
  args: {
    id: 'CheckboxVariantReverseChecked',
    variant: 'reverse',
    checked: true,
  },
  render: (props) => {
    return (
      <div style={{ background: 'pink' }}>
        <Checkbox {...props} />
      </div>
    );
  },
};
