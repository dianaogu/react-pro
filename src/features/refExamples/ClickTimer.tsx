import { Button } from "@shared/ui/Button/Button";
import { useRef } from "react";
import styles from "./refExamples.module.css";

interface ClickData {
    startTime: number | null;
    clickCount: number;
}

export const ClickTimer = () => {
    const clickDataRef = useRef<ClickData>({
        startTime: null,
        clickCount: 0,
    });

    const handleIncrementRef = () => {
        const currentTime = Date.now();

        if (clickDataRef.current.startTime === null) {
            clickDataRef.current.startTime = currentTime;
        }

        clickDataRef.current.clickCount += 1;

        const timeDifference = currentTime - clickDataRef.current.startTime;

        console.log(`Прошло времени: ${timeDifference} мс`);
        console.log(`Количество кликов: ${clickDataRef.current.clickCount}`);
    };

    return (
        <div className={styles.container}>
            1 задача - Click Timer
            <div className={styles.ButtonWidth}>
                <Button onClick={handleIncrementRef} variant="primary" >
                    +1
                </Button>
            </div>
        </div>
    );
};