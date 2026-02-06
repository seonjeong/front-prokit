import { useState } from 'react';

export const useGoal = () => {
  const [goal, setGoal] = useState('');
  const updateGoal = (value: string) => {
    setGoal(value);
  };

  const isGoalValid = goal.length && goal.length <= 30;

  return { goal, updateGoal, isGoalValid };
};
