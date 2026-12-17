import React from 'react';
import styles from './styles.module.css';

export interface UiCardProps {
    /** Заголовок карточки */
    title: string;
    /** Основное описание */
    description?: string;
    /** Короткая метка сверху (например, «Популярный» или категория) */
    badge?: string;
    /** Ссылка на изображение в шапке карточки */
    imageUrl?: string;
    /** Alt-текст для изображения */
    imageAlt?: string;
    /** Визуальный вариант оформления */
    variant?: 'elevated' | 'outlined' | 'filled';
    /** Подсветка карточки при наведении курсора */
    hoverable?: boolean;
    /** Дополнительный контент внутри тела карточки */
    children?: React.ReactNode;
    /** Нижняя панель (например, для кнопки действия или цены) */
    footer?: React.ReactNode;
    className?: string;
}

export const UiCard: React.FC<UiCardProps> = ({
    title,
    description,
    badge,
    imageUrl,
    imageAlt = '',
    variant = 'outlined',
    hoverable = false,
    children,
    footer,
    className = '',
}) => {
    const cardClasses = [
        styles['ui-card'],
        styles[`ui-card--${variant}`],
        hoverable ? styles['ui-card--hoverable'] : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <article className={cardClasses}>
            {imageUrl && (
                <div className={styles['ui-card-media']}>
                    <img src={imageUrl} alt={imageAlt || title} className={styles['ui-card-image']} />
                </div>
            )}

            <div className={styles['ui-card-body']}>
                {badge && <span className={styles['ui-card-badge']}>{badge}</span>}

                <h3 className={styles['ui-card-title']}>{title}</h3>

                {description && <p className={styles['ui-card-description']}>{description}</p>}

                {children && <div className={styles['ui-card-content']}>{children}</div>}
            </div>

            {footer && <div className={styles['ui-card-footer']}>{footer}</div>}
        </article>
    );
};

export default UiCard;