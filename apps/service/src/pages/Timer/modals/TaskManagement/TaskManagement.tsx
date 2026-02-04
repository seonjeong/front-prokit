import { useState, useRef, useLayoutEffect } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import { FormGroup } from '@design-system/components/FormGroup';
import { Input } from '@design-system/components/Input';
import { InputField } from '@design-system/components/InputField';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';
import { IconButton } from '@design-system/components/IconButton';
import { ListItem } from '@design-system/components/ListItem';

import { postTimers } from '@/services/api/timers';

import styles from './TaskManagement.module.scss';

import type {
  TaskId,
  Task,
  UpdateTasksInput,
  EditingDraftMeta,
  EditingDraft,
  EditingState,
} from './TaskManagement.types';

const genreateId = (): TaskId => crypto.randomUUID();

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

  const taskElementRef = useRef<HTMLInputElement>(null);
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
    setTask('');
    taskElementRef.current?.focus();
    const id = genreateId();
    setTasks((tasks) => [...tasks, { id, content: task }]);
  };
  const removeTask = (id: TaskId) => {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  };
  const updateTasks = ({ id, content }: UpdateTasksInput) => {
    setTasks((tasks) => tasks.map((task) => (task.id === id ? { ...task, content } : task)));
  };

  const handleAddTaskClick = (e: MouseEvent) => {
    e.preventDefault();
    addTask(task);
  };
  const handleRemoveTaskClick = (id: TaskId) => {
    removeTask(id);
  };
  const isTasksValid = tasks.length >= 1;

  const editingDraftElementRef = useRef<HTMLInputElement>(null);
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

  const isValid = isGoalValid && isTasksValid;

  const submit = async () => {
    await postTimers({
      data: {
        todayGoal: goal,
        tasks: tasks.map(task => task.content)
      },
    });;
  };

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

      <FormGroup title="할 일 목록 ">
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
