import { Meta, StoryObj } from '@storybook/angular';
import { BfShared } from './bf-shared';

const meta: Meta<BfShared> = {
  title: 'Test story',
  component: BfShared,
};

export default meta;
type Story = StoryObj<BfShared>;

export const Default: Story = {};
