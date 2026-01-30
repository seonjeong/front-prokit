export type Task = { content: string };
export type UpdateTaskInput = {
  index: number;
  content: string;
};

export type EditingDraft = { draftContent: string };
export type EditingState = EditingDraft | null;
