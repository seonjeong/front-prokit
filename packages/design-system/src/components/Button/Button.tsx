import clsx from 'clsx';

import { View } from '@design-system/View';

import styles from './Button.module.scss';

import type { Props, AS } from './Button.types';

function Button<T extends React.ElementType = AS>(props: Props<T>) {
  const {
    as = 'button',

    className,

    ...restProps
  } = props;

  const classname = clsx(className);

  return <View as={as} className={classname} {...restProps} />;
}

export { Button };
