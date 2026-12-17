import type { Meta, StoryObj } from '@storybook/react-vite';
import { UiAccordion } from './UiAccordion';

const faqItems = [
    {
        id: '1',
        question: 'Как подключить библиотеку компонентов к проекту?',
        answer: 'Установите пакет через npm install и импортируйте нужные компоненты в ваш проект.',
    },
    {
        id: '2',
        question: 'Поддерживается ли тёмная тема?',
        answer: 'Да, все компоненты используют CSS-переменные и автоматически адаптируются под выбранную тему.',
    },
    {
        id: '3',
        question: 'Можно ли использовать компоненты с TypeScript?',
        answer: 'Да, библиотека написана на TypeScript и поставляется со всеми необходимыми типами пропсов.',
    },
];

const meta: Meta<typeof UiAccordion> = {
    title: 'UI-Kit/UiAccordion',
    component: UiAccordion,
    args: {
        items: faqItems,
    },
};

export default meta;
type Story = StoryObj<typeof UiAccordion>;

export const Default: Story = {};

export const WithDefaultOpen: Story = {
    args: {
        defaultOpenIds: ['1'],
    },
};

export const AllowMultiple: Story = {
    args: {
        allowMultiple: true,
        defaultOpenIds: ['1', '2'],
    },
};