import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { UMLClassifierUpdate } from '../../main/packages/common/uml-classifier/uml-classifier-update';
import { UMLClass } from '../../main/packages/uml-class-diagram/uml-class/uml-class';

const element = new UMLClass({ name: 'MyClass' });

const meta = {
  component: UMLClassifierUpdate,
  parameters: {
    layout: 'centered',
    apollonProviders: true
  },
  tags: ['autodocs'],
  args: {
    element,
  },
} satisfies Meta<typeof UMLClassifierUpdate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {};