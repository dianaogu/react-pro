import { useRef } from "react";
import styles from "./DebouncedLogger.module.css";

export const DebouncedLogger = () => {
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            console.log(event.target.value);
        }, 1000);
    };

    return (
        <div className={styles.container}>
             Доп задача - Debounced Logger
            <input className={styles.inputClass} onChange={handleChange} />
        </div>
    );
};