import React, { useState } from 'react';
import styles from './styles.module.css';

export interface UiAccordionItem {
    id: string;
    question: string;
    answer: React.ReactNode;
}

export interface UiAccordionProps {
    /** Список вопросов и ответов для блока FAQ */
    items: UiAccordionItem[];
    /** Разрешить открывать несколько пунктов одновременно */
    allowMultiple?: boolean;
    /** Массив id пунктов, открытых по умолчанию */
    defaultOpenIds?: string[];
    className?: string;
}

export const UiAccordion: React.FC<UiAccordionProps> = ({
    items,
    allowMultiple = false,
    defaultOpenIds = [],
    className = '',
}) => {
    const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

    const toggleItem = (id: string) => {
        setOpenIds((prev) => {
            const isOpen = prev.includes(id);
            if (isOpen) {
                return prev.filter((item) => item !== id);
            }
            return allowMultiple ? [...prev, id] : [id];
        });
    };

    return (
        <div className={`${styles['ui-accordion']} ${className}`}>
            {items.map((item) => {
                const isOpen = openIds.includes(item.id);
                const contentId = `accordion-content-${item.id}`;
                const headerId = `accordion-header-${item.id}`;

                return (
                    <div
                        key={item.id}
                        className={`${styles['ui-accordion-item']} ${isOpen ? styles['ui-accordion-item--open'] : ''}`}
                    >
                        <button
                            id={headerId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={contentId}
                            className={styles['ui-accordion-trigger']}
                            onClick={() => toggleItem(item.id)}
                        >
                            <span className={styles['ui-accordion-question']}>{item.question}</span>
                            <span className={styles['ui-accordion-icon']} aria-hidden="true">
                                {isOpen ? '−' : '+'}
                            </span>
                        </button>

                        {isOpen && (
                            <div
                                id={contentId}
                                role="region"
                                aria-labelledby={headerId}
                                className={styles['ui-accordion-content']}
                            >
                                {item.answer}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default UiAccordion;