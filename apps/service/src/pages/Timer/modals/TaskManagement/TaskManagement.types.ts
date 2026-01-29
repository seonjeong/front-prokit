export type Task = { content: string };
export type UpdateTaskParams = {
  index: number;
  content: string;
};

export type EditingTask = { index: number; draftContent: string } | null;
