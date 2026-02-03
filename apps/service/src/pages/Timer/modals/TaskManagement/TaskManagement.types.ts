export type Task = { content: string };
export type UpdateTaskInput = {
  index: number;
  content: string;
};

export type EditingDraftStatus = 'pristine' | 'valid' | 'invalid';
export type EditingDraftMeta = { isValid: boolean; touched: boolean };
export type EditingDraft = { draftContent: string } & EditingDraftMeta;
export type EditingState = EditingDraft | null;
