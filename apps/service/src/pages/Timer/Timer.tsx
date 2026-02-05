import { useState } from 'react';

// import styles from './Timer.module.scss';

import { TaskManagement } from './modals/TaskManagement';

type Status = 'init' | 'play' | 'pause' | 'stop';

function Timer() {
  const [status, setStatus] = useState<Status>('init');
  const handleStatusClick = (status: Status) => {
    setStatus(status);
  };

  return (
    <>
      <button
        onClick={() => {
          handleStatusClick('play');
        }}
      >
        play
      </button>
      <button
        onClick={() => {
          handleStatusClick('pause');
        }}
      >
        pause
      </button>
      <button
        onClick={() => {
          handleStatusClick('stop');
        }}
      >
        stop
      </button>
      {(status === 'play' || status === 'pause') && <TaskManagement />}
    </>
  );
}

export { Timer };
