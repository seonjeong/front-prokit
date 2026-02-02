export type Task = { content: string };
export type UpdateTaskInput = {
  index: number;
  content: string;
};

export type EditingDraftStatus = 'pristine' | 'valid' | 'invalid';
export type EditingDraft = { draftContent: string; status: EditingDraftStatus };
export type EditingState = EditingDraft | null;
