import { useEffect, useRef, useState } from "react";
import styles from "./PreviousInput.module.css";

export const PreviousInput = () => {
    const [value, setValue] = useState("");
    const previousValueRef = useRef("");
    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        if (textRef.current) {
            textRef.current.textContent =
                `Предыдущее значение: ${previousValueRef.current}`;
        }

        previousValueRef.current = value;
    }, [value]);

    return (
        <div className={styles.container}>
            2 задача - Previous Input
        <div>
            <input
                value={value}
                onChange={(event) => setValue(event.target.value)}
            />

            <p ref={textRef}>Предыдущее значение: </p>
        </div>
          </div>
    );
};