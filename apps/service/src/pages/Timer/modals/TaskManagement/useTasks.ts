import { useState } from 'react';

import type {
  TaskId,
  Task,
  UpdateTasksInput,
  ToggleCompletedTaskInput,
} from './TaskManagement.types';

const genreateId = (): TaskId => crypto.randomUUID();

export type Options = {
  tasks?: { id: string; content: string; isCompleted: boolean }[];
  onResetNewTaskForm: () => void;
};

export const useTasks = ({ tasks: tasksOptions, onResetNewTaskForm }: Options) => {
  const [tasks, setTasks] = useState<Task[]>(tasksOptions || []);
  const addTask = (task: string) => {
    const id = genreateId();
    setTasks((tasks) => [...tasks, { id, content: task }]);

    onResetNewTaskForm();
  };
  const removeTask = (id: TaskId) => {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  };
  const updateTasks = ({ id, content }: UpdateTasksInput) => {
    setTasks((tasks) => tasks.map((task) => (task.id === id ? { ...task, content } : task)));
  };
  const isTasksValid = tasks.length >= 1;

  const toggleCompletedTask = ({ id, checked }: ToggleCompletedTaskInput) => {
    setTasks((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, isCompleted: checked } : task)),
    );
  };

  return { tasks, addTask, removeTask, updateTasks, isTasksValid, toggleCompletedTask };
};
