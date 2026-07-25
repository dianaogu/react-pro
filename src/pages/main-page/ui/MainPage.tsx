import styles from './MainPage.module.css';
import { ClickTimer } from '@features/refExamples/ClickTimer';
import { DebouncedLogger } from '@features/refExamples/DebouncedLogger';
import { FocusTracker } from '@features/refExamples/FocusTracker';
import { PreviousInput } from '@features/refExamples/PreviousInput';
import { WebSocketLogger } from '@features/refExamples/WebSocketLogger';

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