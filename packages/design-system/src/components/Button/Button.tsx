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
    pill,
    variant,
    size,
    block,
    align,

    ...restProps
  } = props;

  const modifiers = {
    shape: shape && styles[`shape-${shape}`],
    pill: pill && styles[`pill-${pill}`],
    variant: variant && styles[`variant-${variant}`],
    size: size && styles[`size-${size}`],
    block: block && styles[`block-${block}`],
    align: align && styles[`align-${align}`],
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
