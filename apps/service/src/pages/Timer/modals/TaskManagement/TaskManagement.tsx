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

export function TaskManagement() {
  const [goal, setGoal] = useState('');
  const handleGoalChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setGoal(e.target.value);
  };

  const [task, setTask] = useState('');
  const handleTaskChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setTask(e.target.value);
  };

  const [tasks] = useState<{ content: string }[]>([]);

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
            <ButtonLink variant="primary" strong>
              추가
            </ButtonLink>
          </InputField.Adorment>
        </InputField>
      </FormGroup>

      <ListItem>
        {tasks.map((task) => {
          return (
            <ListItem.Item
              variant="primary"
              right={
                <>
                  <IconButton icon="edit" reverse />
                  <IconButton icon="trash" reverse />
                </>
              }
            >
              {task.content}
            </ListItem.Item>
          );
        })}
      </ListItem>
      <hr />
      <Button variant="secondary">취소 </Button>
      <Button variant="primary">타이머 시작하기</Button>
    </div>
  );
}
