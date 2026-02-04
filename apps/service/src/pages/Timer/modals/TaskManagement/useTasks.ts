import { useState } from 'react';

import type { TaskId, Task, UpdateTasksInput } from './TaskManagement.types';

const genreateId = (): TaskId => crypto.randomUUID();

export type Options = {
  resetTask: () => void;
};

export const useTasks = ({ resetTask }: Options) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (task: string) => {
    resetTask();

    const id = genreateId();
    setTasks((tasks) => [...tasks, { id, content: task }]);
  };
  const removeTask = (id: TaskId) => {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  };
  const updateTasks = ({ id, content }: UpdateTasksInput) => {
    setTasks((tasks) => tasks.map((task) => (task.id === id ? { ...task, content } : task)));
  };
  const isTasksValid = tasks.length >= 1;

  return { tasks, addTask, removeTask, updateTasks, isTasksValid };
};
