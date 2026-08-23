import {
    KeyboardEvent,
    MouseEvent,
    ReactNode,
    RefObject,
    useEffect,
    useRef,
} from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';

import s from './Modal.module.css';

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    triggerRef?: RefObject<HTMLElement | null>;
    className?: string;
};

export const Modal = ({
    isOpen,
    onClose,
    children,
    triggerRef,
    className,
}: ModalProps) => {
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        // После открытия модалки ставим фокус на крестик.
        closeButtonRef.current?.focus();

        const handleEscape = (event: globalThis.KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('keydown', handleEscape);

            // После закрытия возвращаем фокус на trigger.
            triggerRef?.current?.focus();
        };
    }, [isOpen, onClose, triggerRef]);

    if (!isOpen) {
        return null;
    }

    const modalRoot = document.getElementById('modal-root');

    if (!modalRoot) {
        return null;
    }

    const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    const handleModalKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        // Не даём Tab вывести фокус за пределы модалки.
        if (event.key !== 'Tab') {
            return;
        }

        const focusableElements = event.currentTarget.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements.length) {
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    };

    return ReactDOM.createPortal(
        <div
            className={s.overlay}
            onMouseDown={handleOverlayClick}
        >
            <div
                className={classNames(s.modal, className)}
                role="dialog"
                aria-modal="true"
                onKeyDown={handleModalKeyDown}
            >
                <button
                    ref={closeButtonRef}
                    type="button"
                    className={s.close}
                    aria-label="Закрыть модальное окно"
                    onClick={onClose}
                >
                    ×
                </button>

                {children}
            </div>
        </div>,
        modalRoot
    );
};