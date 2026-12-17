import type { Meta, StoryObj } from '@storybook/react-vite';
import { UiCard } from './UiCard';

const meta: Meta<typeof UiCard> = {
    title: 'UI-Kit/UiCard',
    component: UiCard,
    args: {
        title: 'Облачная аналитика',
        description: 'Отслеживайте ключевые метрики продукта в реальном времени с помощью готовых дашбордов.',
        variant: 'outlined',
        hoverable: false,
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['outlined', 'elevated', 'filled'],
        },
    },
};

export default meta;
type Story = StoryObj<typeof UiCard>;

export const Default: Story = {};

export const WithBadgeAndFooter: Story = {
    args: {
        badge: 'Тариф Pro',
        title: 'Командный доступ',
        description: 'Неограниченное количество проектов, приоритетная поддержка и интеграция по API.',
        variant: 'elevated',
        hoverable: true,
        footer: (
            <>
                <strong>2 990 ₽ / мес</strong>
                <button
                    type="button"
                    style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#2563eb',
                        color: '#fff',
                        cursor: 'pointer',
                    }}
                >
                    Выбрать
                </button>
            </>
        ),
    },
};

export const WithImage: Story = {
    args: {
        badge: 'Кейс',
        title: 'Автоматизация техподдержки',
        description: 'Как сократить время первого ответа клиенту до 30 секунд.',
        imageUrl: 'https://unsplash.com',
        hoverable: true,
    },
};