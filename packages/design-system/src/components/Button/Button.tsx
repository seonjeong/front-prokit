import clsx from 'clsx';

import { View } from '@design-system/View';

import styles from './Button.module.scss';

import type { Props, AS } from './Button.types';

const classnameDefault = 'ui-btn';

function Button<T extends React.ElementType = AS>(props: Props<T>) {
  const {
    as = 'button',

    className,

    ...restProps
  } = props;

  const classname = clsx({
    [styles[classnameDefault] || classnameDefault]: true,
    [styles.root || '']: !!styles.root,
    [className]: className,
  });

  return <View as={as} className={classname} {...restProps} />;
}

export { Button };
