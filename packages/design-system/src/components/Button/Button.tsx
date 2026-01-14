import clsx from 'clsx';

import { View } from '@design-system/View';

import styles from './Button.module.scss';

import type { Props, AS } from './Button.types';

const classnameDefault = 'ui-btn';

function Button<T extends React.ElementType = AS>(props: Props<T>) {
  const {
    as = 'button',

    className,

    shape = 'default',

    ...restProps
  } = props;

  const modifiers = {
    shape: shape && styles[`shape-${shape}`],
  };

  const classname = clsx(
    styles[classnameDefault],
    classnameDefault,
    styles.root,
    Object.values(modifiers),
    {
      [className]: !!className,
    },
  );

  return <View as={as} className={classname} {...restProps} />;
}

export { Button };
