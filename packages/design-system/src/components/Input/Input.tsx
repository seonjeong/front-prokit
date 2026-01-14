import clsx from 'clsx';

import { View } from '@design-system/View';

import styles from './Input.module.scss';

import type { Props, AS } from './Input.types';

const classnameDefault = 'ui-input';

function Input<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'input', className, ...restProps } = props;

  const modifiers = {};

  const classname = clsx(
    styles[classnameDefault],
    classnameDefault,
    styles.root,
    Object.values(modifiers),
    {
      [className]: !!className,
    },
  );

  return (
    <div className={classname}>
      <View as={as} {...restProps} />
    </div>
  );
}

export { Input };
