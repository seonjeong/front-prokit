export type TaskId = string;
export type Task = { id: TaskId; content: string; isCompleted?: boolean };
export type UpdateTasksInput = {
  id: TaskId;
  content: string;
};
export type ToggleCompletedTaskInput = {
  id: TaskId;
  isCompleted: boolean;
};

export type EditingDraftStatus = 'pristine' | 'valid' | 'invalid';
export type EditingDraftMeta = { isValid: boolean; touched: boolean };
export type EditingDraft = { draftContent: string } & EditingDraftMeta;
export type EditingState = EditingDraft | null;
