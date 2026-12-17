import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';

export interface UiNavbarItem {
    id: string;
    label: string;
    href: string;
    active?: boolean;
}

export interface UiNavbarProps {
    /** Логотип или название бренда слева */
    logo: React.ReactNode;
    /** Ссылка при клике на логотип */
    logoHref?: string;
    /** Пункты навигационного меню */
    items: UiNavbarItem[];
    /** Внешнее управление активным пунктом по id (опционально) */
    activeItemId?: string;
    /** Дополнительные элементы справа (кнопки, переключатель темы и т.д.) */
    actions?: React.ReactNode;
    /** Фиксировать шапку при прокрутке страницы */
    sticky?: boolean;
    /** Обработчик клика по пункту меню */
    onItemClick?: (item: UiNavbarItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
    className?: string;
}

export const UiNavbar: React.FC<UiNavbarProps> = ({
    logo,
    logoHref = '#',
    items,
    activeItemId,
    actions,
    sticky = false,
    onItemClick,
    className = '',
}) => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const initialActiveId =
        activeItemId ?? items.find((item) => item.active)?.id ?? items[0]?.id ?? '';

    const [selectedId, setSelectedId] = useState<string>(initialActiveId);

    useEffect(() => {
        if (activeItemId !== undefined) {
            setSelectedId(activeItemId);
        }
    }, [activeItemId]);

    const currentActiveId = activeItemId !== undefined ? activeItemId : selectedId;

    const headerClasses = [
        styles['ui-navbar'],
        sticky ? styles['ui-navbar--sticky'] : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const handleLinkClick = (item: UiNavbarItem, event: React.MouseEvent<HTMLAnchorElement>) => {
        if (activeItemId === undefined) {
            setSelectedId(item.id);
        }
        setIsMobileOpen(false);
        onItemClick?.(item, event);
    };

    return (
        <header className={headerClasses}>
            <div className={styles['ui-navbar-container']}>
                <a href={logoHref} className={styles['ui-navbar-logo']}>
                    {logo}
                </a>

                <nav
                    aria-label="Основная навигация"
                    className={`${styles['ui-navbar-nav']} ${isMobileOpen ? styles['ui-navbar-nav--open'] : ''}`}
                >
                    <ul className={styles['ui-navbar-list']}>
                        {items.map((item) => {
                            const isActive = item.id === currentActiveId;

                            return (
                                <li key={item.id} className={styles['ui-navbar-item']}>
                                    <a
                                        href={item.href}
                                        aria-current={isActive ? 'page' : undefined}
                                        className={`${styles['ui-navbar-link']} ${isActive ? styles['ui-navbar-link--active'] : ''}`}
                                        onClick={(event) => handleLinkClick(item, event)}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {actions && <div className={styles['ui-navbar-actions-mobile']}>{actions}</div>}
                </nav>

                <div className={styles['ui-navbar-right']}>
                    {actions && <div className={styles['ui-navbar-actions']}>{actions}</div>}

                    <button
                        type="button"
                        aria-label={isMobileOpen ? 'Закрыть меню' : 'Открыть меню'}
                        aria-expanded={isMobileOpen}
                        className={styles['ui-navbar-burger']}
                        onClick={() => setIsMobileOpen((prev) => !prev)}
                    >
                        {isMobileOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>
        </header>
    );
};