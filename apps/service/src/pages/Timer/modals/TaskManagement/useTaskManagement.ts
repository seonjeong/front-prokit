import { useState, useRef, useLayoutEffect } from 'react';

import { postTimers } from '@/services/api/timers';

import type {
  TaskId,
  Task,
  UpdateTasksInput,
  EditingDraftMeta,
  EditingDraft,
  EditingState,
} from './TaskManagement.types';

const genreateId = (): TaskId => crypto.randomUUID();

export const useTaskManagement = () => {
  const [goal, setGoal] = useState('');
  const updateGoal = (value: string) => {
    setGoal(value);
  };

  const isGoalValid = goal.length && goal.length <= 30;

  const taskElementRef = useRef<HTMLInputElement | null>(null);
  const [task, setTask] = useState('');
  const updateTask = (value: string) => {
    setTask(value);
  };
  const isTaskValid = task.length && task.length <= 30;

  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (task: string) => {
    setTask('');
    taskElementRef.current?.focus();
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

  const editingDraftElementRef = useRef<HTMLInputElement | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<TaskId | null>(null);
  const [editingTaskDraft, setEditingTaskDraft] = useState<EditingState>(null);

  const checkValidation = (value: string) => !!(value.length && value.length <= 30);
  const toDaftStatus = (draftMeta: null | EditingDraftMeta) => {
    if (draftMeta === null) return 'pristine';
    const { touched, isValid } = draftMeta;
    return !touched ? 'pristine' : isValid ? 'valid' : 'invalid';
  };

  const startEdit = (id: TaskId, task: Task) => {
    setEditingTaskId(id);
    setEditingTaskDraft({
      draftContent: task.content,
      isValid: true,
      touched: true,
    });
  };
  const endEdit = () => {
    setEditingTaskId(null);
    setEditingTaskDraft(null);
  };
  const commitEdit = (id: TaskId, editingDraft: EditingDraft) => {
    updateTasks({ id, content: editingDraft.draftContent });
  };
  const updateEdit = (value: EditingDraft['draftContent']) => {
    const isValid = checkValidation(value);
    setEditingTaskDraft(
      (editingTask) =>
        editingTask && { ...editingTask, draftContent: value, touched: true, isValid },
    );
  };
  const confirmEdit = (id: TaskId, editingDraft: EditingDraft) => {
    commitEdit(id, editingDraft);
    endEdit();
  };
  useLayoutEffect(() => {
    if (editingTaskId === null) return;
    editingDraftElementRef.current?.focus();
  }, [editingTaskId]);

  const status = toDaftStatus(editingTaskDraft);

  const isValid = isGoalValid && isTasksValid;

  const submit = async () => {
    await postTimers({
      data: {
        todayGoal: goal,
        tasks: tasks.map((task) => task.content),
      },
    });
  };

  return {
    // goal
    goal,
    updateGoal,
    isGoalValid,

    // task
    taskElementRef,
    task,
    updateTask,
    isTaskValid,

    // tasks
    tasks,
    addTask,
    removeTask,
    updateTasks,
    isTasksValid,

    // editingTask
    editingDraftElementRef,
    editingTaskId,
    editingTaskDraft,
    startEdit,
    endEdit,
    updateEdit,
    commitEdit,
    confirmEdit,
    status,

    // isValid
    isValid,

    // sumbit
    submit,
  };
};
