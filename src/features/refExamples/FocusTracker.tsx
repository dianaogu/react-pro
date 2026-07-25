import { useRef } from "react";
import styles from "./refExamples.module.css";

export const FocusTracker = () => {
    const firstInputRef = useRef<HTMLInputElement>(null);
    const secondInputRef = useRef<HTMLInputElement>(null);
    const transitionCountRef = useRef(0);

    const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
        const previousElement = event.relatedTarget;

        if (
            previousElement === firstInputRef.current ||
            previousElement === secondInputRef.current
        ) {
            transitionCountRef.current += 1;

            console.log(
                "Количество переходов между полями:",
                transitionCountRef.current,
            );
        }
    };

    const handleFocusFirst = () => {
        firstInputRef.current?.focus();
    };

    return (
        <div className={styles.container}>
            3 задача - Focus Tracker
            <div className={styles.rowContainer}>
                <input ref={firstInputRef} onFocus={handleFocus} />

                <input ref={secondInputRef} onFocus={handleFocus} />

                <button type="button" onClick={handleFocusFirst}>
                    Сфокусировать на первом
                </button>
            </div>
        </div>

    );
};