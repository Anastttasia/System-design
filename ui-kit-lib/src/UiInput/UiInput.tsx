import React from 'react';
import styles from './styles.module.css';

export interface UiInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    /** Подпись над полем ввода */
    label?: string;
    /** Текст ошибки; включает состояние ошибки */
    error?: string;
    /** Подсказка под полем (показывается, если нет ошибки) */
    hint?: string;
}

export const UiInput: React.FC<UiInputProps> = ({
    id,
    label,
    error,
    hint,
    disabled,
    className = '',
    ...props
}) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
        <div className={`${styles['ui-input-field']} ${className}`}>
            {label && (
                <label htmlFor={inputId} className={styles['ui-input-label']}>
                    {label}
                </label>
            )}

            <input
                id={inputId}
                disabled={disabled}
                aria-invalid={Boolean(error)}
                className={`${styles['ui-input']} ${error ? styles['ui-input--error'] : ''}`}
                {...props}
            />

            {error ? (
                <span
                    className={`${styles['ui-input-message']} ${styles['ui-input-message--error']}`}
                    role="alert"
                >
                    {error}
                </span>
            ) : hint ? (
                <span className={styles['ui-input-message']}>{hint}</span>
            ) : null}
        </div>
    );
};

export default UiInput;