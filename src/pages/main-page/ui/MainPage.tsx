import styles from './MainPage.module.css';
import { ClickTimer } from '@features/ClickTimer/ClickTimer';
import { DebouncedLogger } from '@features/DebouncedLogger/DebouncedLogger';
import { FocusTracker } from '@features/FocusTracker/FocusTracker';
import { PreviousInput } from '@features/PreviousInput/PreviousInput';
import { WebSocketLogger } from '@features/WebSocketLogger/WebSocketLogger';

export const MainPage = () => {

  return (
    <div className={styles.pageWrapper}>
      <ClickTimer />
      <PreviousInput />
      <FocusTracker />
      <DebouncedLogger />
      <WebSocketLogger />
    </div>
  );
};