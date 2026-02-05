import { useState, useEffect } from 'react';

import { getTimers } from '@/services/api/timers';
import { getStudyLogsStudyLogId } from '@/services/api/studyLogs';

// import styles from './Timer.module.scss';

import { TaskManagement } from './modals/TaskManagement';

type Status = 'init' | 'play' | 'pause' | 'stop';

type StudyLogData = {
  goal: string;
  tasks: {
    id: string;
    content: string;
    isCompleted: boolean;
  }[];
};

function Timer() {
  const [status, setStatus] = useState<Status>('init');
  const handleStatusClick = (status: Status) => {
    setStatus(status);
  };

  const [studyLogTask, setStudyLogTask] = useState<StudyLogData | null>(null);

  const getStudyLogsStudyLogIdData = async () => {
    const timer = await getTimers();

    if (!timer) return;
    const { studyLogId } = timer;

    const studyLog = await getStudyLogsStudyLogId({
      params: { studyLogId },
    });
    if (!studyLog) return;

    setStudyLogTask({
      goal: studyLog.data.todayGoal,
      tasks: studyLog.data.tasks,
    });
  };
  useEffect(() => {
    getStudyLogsStudyLogIdData();
  }, []);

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
      {(status === 'play' || status === 'pause') && <TaskManagement data={studyLogTask} />}
    </>
  );
}

export { Timer };
