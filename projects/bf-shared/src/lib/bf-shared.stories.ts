import { Meta, StoryObj } from '@storybook/angular';
import { BfShared } from './bf-shared';

const meta: Meta<BfShared> = {
  title: 'Example/Counter (No Zone)',
  component: BfShared,
};

export default meta;
type Story = StoryObj<BfShared>;

export const Default: Story = {};
