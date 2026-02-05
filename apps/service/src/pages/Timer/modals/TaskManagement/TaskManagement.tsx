import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import { FormGroup } from '@design-system/components/FormGroup';
import { Input } from '@design-system/components/Input';
import { Checkbox } from '@design-system/components/Checkbox';
import { InputField } from '@design-system/components/InputField';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';
import { IconButton } from '@design-system/components/IconButton';
import { ListItem } from '@design-system/components/ListItem';

import styles from './TaskManagement.module.scss';

import { useTaskManagement } from './useTaskManagement';

import type { TaskId } from './TaskManagement.types';

type Mode = 'organize' | 'complete';

type Props = {
  data: {
    goal: string;
    tasks: { id: string; content: string; isCompleted: boolean }[];
  } | null;
};

export function TaskManagement(props: Props) {
  const { data } = props;

  const [mode, setMode] = useState<Mode>(!data ? 'organize' : 'complete');
  const handleModeChange = () => {
    setMode('organize');
  };

  const taskManagement = useTaskManagement({ data });

  const {
    // goal
    goal,
    updateGoal,
  } = taskManagement;

  const handleGoalChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    updateGoal(e.target.value);
  };

  const {
    // task
    taskElementRef,
    task,
    updateTask,
    isTaskValid,
  } = taskManagement;

  const handleTaskChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    updateTask(e.target.value);
  };

  const {
    // tasks
    tasks,
    addTask,
    removeTask,
    toggleTaskCompleted,
  } = taskManagement;

  const handleAddTaskClick = (e: MouseEvent) => {
    e.preventDefault();
    addTask(task);
  };
  const handleRemoveTaskClick = (id: TaskId) => {
    removeTask(id);
  };
  const handleToggleCompletedTaskChange = (id: TaskId, checked: boolean) => {
    toggleTaskCompleted({ id, isCompleted: checked });
  };

  const {
    // editingTask
    editingDraftElementRef,
    editingTaskId,
    editingTaskDraft,
    startEdit,
    updateEdit,
    confirmEdit,
    status,
  } = taskManagement;

  const handleEditTaskClick = (id: TaskId) => {
    const task = tasks.find((task) => task.id === id);
    if (!task) return;

    startEdit(id, task);
  };

  const handleEditTaskChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateEdit(e.target.value);
  };
  const handleConfirmTaskClick = () => {
    if (editingTaskId === null || editingTaskDraft === null) return;

    confirmEdit(editingTaskId, editingTaskDraft);
  };

  const {
    // isValid
    isValid,

    // sumbit
    submit,
  } = taskManagement;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit();
  };

  return (
    <div className={styles[`task-management`]}>
      <Input
        shape="normal"
        size="large"
        placeholder="test"
        value={goal}
        onChange={handleGoalChange}
      />

      <FormGroup
        title={
          <FormGroup.Title right={<button onClick={handleModeChange}>할 일 수정</button>}>
            할 일 목록
          </FormGroup.Title>
        }
      >
        <InputField>
          <Input
            shape="default"
            size="large"
            ref={taskElementRef}
            value={task}
            onChange={handleTaskChange}
          />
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
        {tasks.map((task) => {
          if (mode === 'complete') {
            return (
              <ListItem.Item
                variant={task.isCompleted ? 'subtle' : 'primary'}
                right={
                  <>
                    <Checkbox
                      checked={task.isCompleted}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        handleToggleCompletedTaskChange(task.id, e.target.checked);
                      }}
                    />
                  </>
                }
              >
                {task.content}
              </ListItem.Item>
            );
          }

          return editingTaskId === null || editingTaskId !== task.id ? (
            <ListItem.Item
              variant="primary"
              right={
                <>
                  <IconButton
                    icon="edit"
                    reverse
                    onClick={() => {
                      handleEditTaskClick(task.id);
                    }}
                  />
                  <IconButton
                    icon="trash"
                    reverse
                    onClick={() => {
                      handleRemoveTaskClick(task.id);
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
                ref={editingDraftElementRef}
                value={editingTaskDraft?.draftContent}
                onChange={handleEditTaskChange}
              />
            </ListItem.Item>
          );
        })}
      </ListItem>
      <hr />
      <Button variant="secondary">취소 </Button>
      <Button variant="primary" disabled={!isValid} onClick={handleSubmit}>
        타이머 시작하기
      </Button>
    </div>
  );
}
