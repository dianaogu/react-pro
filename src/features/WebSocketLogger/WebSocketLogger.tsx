import { useEffect, useRef } from "react";
import styles from "./WebSocketLogger.module.css";

export const WebSocketLogger = () => {
    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        socketRef.current = new WebSocket("wss://echo.websocket.org");

        socketRef.current.onmessage = (event) => {
            console.log("Получено сообщение:", event.data);
        };

        return () => {
            socketRef.current?.close();
        };
    }, []);

    return <div className={styles.container}> Доп. задача - WebSocket Logger</div>;
};