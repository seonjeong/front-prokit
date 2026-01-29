export type Task = { content: string };
export type UpdateTaskInput = {
  index: number;
  content: string;
};

export type EditingTask = { draftContent: string } | null;
