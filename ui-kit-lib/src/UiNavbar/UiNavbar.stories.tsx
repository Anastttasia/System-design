import type { Meta, StoryObj } from '@storybook/react-vite';
import { UiNavbar } from './UiNavbar';

const navItems = [
    { id: 'features', label: 'Преимущества', href: '#features', active: true },
    { id: 'pricing', label: 'Тарифы', href: '#pricing' },
    { id: 'faq', label: 'FAQ', href: '#faq' },
    { id: 'contacts', label: 'Контакты', href: '#contacts' },
];

const meta: Meta<typeof UiNavbar> = {
    title: 'UI-Kit/UiNavbar',
    component: UiNavbar,
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        logo: 'TechSolutions',
        items: navItems,
        sticky: false,
    },
};

export default meta;
type Story = StoryObj<typeof UiNavbar>;

export const Default: Story = {};

export const WithActions: Story = {
    args: {
        actions: (
            <button
                type="button"
                style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#2563eb',
                    color: '#ffffff',
                    fontWeight: 500,
                    cursor: 'pointer',
                }}
            >
                Оставить заявку
            </button>
        ),
    },
};