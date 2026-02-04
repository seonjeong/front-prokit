import { useState, useRef } from 'react';

export const useTask = () => {
  const taskElementRef = useRef<HTMLInputElement | null>(null);
  const [task, setTask] = useState('');
  const updateTask = (value: string) => {
    setTask(value);
  };
  const isTaskValid = task.length && task.length <= 30;

  return { taskElementRef, task, updateTask, setTask, isTaskValid };
};
