import { postTimers } from '@/services/api/timers';

import { useGoal } from './useGoal';
import { useTask } from './useTask';
import { useTasks } from './useTasks';
import { useEditingTask } from './useEditingTask';

type Options = {
  data: {
    goal: string;
    tasks: { id: string; content: string; isCompleted: boolean }[];
  } | null;
};

export const useTaskManagement = (options: Options) => {
  const { data } = options;

  const { goal, updateGoal, isGoalValid } = useGoal();

  const { taskElementRef, task, updateTask, resetTask, isTaskValid } = useTask();

  const { tasks, addTask, removeTask, updateTasks, isTasksValid, toggleCompletedTask } = useTasks({
    ...(data ? { tasks: data.tasks } : {}),
    onResetNewTaskForm: resetTask,
  });

  const {
    editingDraftElementRef,
    editingTaskId,
    editingTaskDraft,
    startEdit,
    updateEdit,
    endEdit,
    commitEdit,
    confirmEdit,
    status,
  } = useEditingTask({
    onConfirm: updateTasks,
  });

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
    toggleCompletedTask,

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
