import type { Meta, StoryObj } from '@storybook/react-vite';
import { UiInput } from './UiInput';

const meta: Meta<typeof UiInput> = {
    title: 'UI-Kit/UiInput',
    component: UiInput,
    args: {
        label: 'Email',
        placeholder: 'name@example.com',
        hint: 'Используйте рабочий адрес',
    },
    argTypes: {
        onChange: { action: 'changed' },
    },
};

export default meta;
type Story = StoryObj<typeof UiInput>;

export const Default: Story = {};

export const WithValue: Story = {
    args: {
        defaultValue: 'user@company.ru',
    },
};

export const WithError: Story = {
    args: {
        defaultValue: 'wrong-email',
        error: 'Введите корректный email',
    },
};

export const Disabled: Story = {
    args: {
        defaultValue: 'Заблокированное значение',
        disabled: true,
    },
};