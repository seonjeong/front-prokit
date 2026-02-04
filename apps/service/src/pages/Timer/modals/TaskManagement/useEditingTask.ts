import { useState, useRef, useLayoutEffect } from 'react';

import type {
  TaskId,
  Task,
  UpdateTasksInput,
  EditingDraftMeta,
  EditingDraft,
  EditingState,
} from './TaskManagement.types';

type Options = {
  updateTasks: (value: UpdateTasksInput) => void;
};

export const useEditingTask = (options: Options) => {
  const { updateTasks } = options;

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

  return {
    editingDraftElementRef,
    editingTaskId,
    editingTaskDraft,
    startEdit,
    updateEdit,
    endEdit,
    commitEdit,
    confirmEdit,
    status,
  };
};
