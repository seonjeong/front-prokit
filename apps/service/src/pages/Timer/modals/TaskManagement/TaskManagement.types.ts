export type Task = { content: string };
export type UpdateTaskInput = {
  index: number;
  content: string;
};

export type EditingDraftStatus = 'pristine' | 'valid' | 'invalid';
export type EditingDraft = { draftContent: string; isValid: boolean; touched: boolean };
export type EditingState = EditingDraft | null;
