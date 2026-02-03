import { useState } from 'react';
import type { ChangeEvent } from 'react';

import { FormGroup } from '@design-system/components/FormGroup';
import { Input } from '@design-system/components/Input';
import { InputField } from '@design-system/components/InputField';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';
import { IconButton } from '@design-system/components/IconButton';
import { ListItem } from '@design-system/components/ListItem';

import styles from './TaskManagement.module.scss';

import type {
  Task,
  UpdateTasksInput,
  EditingDraftMeta,
  EditingDraft,
  EditingState,
} from './TaskManagement.types';

export function TaskManagement() {
  const [goal, setGoal] = useState('');
  const updateGoal = (value: string) => {
    setGoal(value);
  };
  const handleGoalChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    updateGoal(e.target.value);
  };

  const isGoalValid = goal.length && goal.length <= 30;

  const [task, setTask] = useState('');
  const updateTask = (value: string) => {
    setTask(value);
  };
  const handleTaskChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    updateTask(e.target.value);
  };
  const isTaskValid = task.length && task.length <= 30;

  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (task: string) => {
    setTasks((tasks) => [...tasks, { content: task }]);
  };
  const removeTask = (index: number) => {
    setTasks((tasks) => tasks.filter((_, taskIndex) => taskIndex !== index));
  };
  const updateTasks = ({ index, content }: UpdateTasksInput) => {
    setTasks((tasks) => tasks.map((task, taskIndex) => (taskIndex === index ? { content } : task)));
  };

  const handleAddTaskClick = (e: MouseEvent) => {
    e.preventDefault();
    addTask(task);
  };
  const handleRemoveTaskClick = (index: number) => {
    removeTask(index);
  };
  const isTasksValid = tasks.length >= 1;

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingTaskDraft, setEditingTaskDraft] = useState<EditingState>(null);

  const checkValidation = (value: string) => !!(value.length && value.length <= 30);
  const toDaftStatus = (draftMeta: null | EditingDraftMeta) => {
    if (draftMeta === null) return 'pristine';
    const { touched, isValid } = draftMeta;
    return !touched ? 'pristine' : isValid ? 'valid' : 'invalid';
  };

  const startEdit = (index: number, task: Task) => {
    setEditingTaskId(index);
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
  const commitEdit = (index: number, editingDraft: EditingDraft) => {
    updateTasks({ index, content: editingDraft.draftContent });
  };
  const updateEdit = (value: EditingDraft['draftContent']) => {
    const isValid = checkValidation(value);
    setEditingTaskDraft(
      (editingTask) =>
        editingTask && { ...editingTask, draftContent: value, touched: true, isValid },
    );
  };
  const confirmEdit = (index: number, editingDraft: EditingDraft) => {
    commitEdit(index, editingDraft);
    endEdit();
  };

  const status = toDaftStatus(editingTaskDraft);

  const handleEditTaskClick = (index: number) => {
    const task = tasks.find((_, taskIndex) => taskIndex === index);
    if (!task) return;

    startEdit(index, task);
  };

  const handleEditTaskChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateEdit(e.target.value);
  };
  const handleConfirmTaskClick = () => {
    if (editingTaskId === null || editingTaskDraft === null) return;

    confirmEdit(editingTaskId, editingTaskDraft);
  };

  const isValid = isGoalValid && isTasksValid;

  return (
    <div className={styles[`task-management`]}>
      <Input
        shape="normal"
        size="large"
        placeholder="test"
        value={goal}
        onChange={handleGoalChange}
      />

      <FormGroup title="할 일 목록 ">
        <InputField>
          <Input shape="default" size="large" value={task} onChange={handleTaskChange} />
          <InputField.Adorment position="end">
            <ButtonLink
              variant="primary"
              strong
              disabled={!isTaskValid}
              onClick={handleAddTaskClick}
            >
              추가
            </ButtonLink>
          </InputField.Adorment>
        </InputField>
      </FormGroup>

      <ListItem>
        {tasks.map((task, index) => {
          return editingTaskId === null || editingTaskId !== index ? (
            <ListItem.Item
              variant="primary"
              right={
                <>
                  <IconButton
                    icon="edit"
                    reverse
                    onClick={() => {
                      handleEditTaskClick(index);
                    }}
                  />
                  <IconButton
                    icon="trash"
                    reverse
                    onClick={() => {
                      handleRemoveTaskClick(index);
                    }}
                  />
                </>
              }
            >
              {task.content}
            </ListItem.Item>
          ) : (
            <ListItem.Item
              variant="primary"
              right={
                <>
                  <IconButton
                    icon="check"
                    reverse
                    disabled={status !== 'valid'}
                    onClick={handleConfirmTaskClick}
                  />
                </>
              }
            >
              <Input
                shape="normal"
                variant="reverse"
                {...(status === 'invalid' ? { status: 'error' } : {})}
                value={editingTaskDraft?.draftContent}
                onChange={handleEditTaskChange}
              />
            </ListItem.Item>
          );
        })}
      </ListItem>
      <hr />
      <Button variant="secondary">취소 </Button>
      <Button variant="primary" disabled={!isValid}>
        타이머 시작하기
      </Button>
    </div>
  );
}
