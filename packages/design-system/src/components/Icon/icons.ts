import EditIcon from './imgs/icon-edit.svg';
import TrashIcon from './imgs/icon-trash.svg';
import CheckIcon from './imgs/icon-check.svg';

export const icons = {
  edit: EditIcon,
  trash: TrashIcon,
  check: CheckIcon,
};

export type IconName = keyof typeof icons;
