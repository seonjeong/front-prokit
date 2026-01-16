import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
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

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return <View as={as} className={classname} {...restProps} />;
}

export { Button };
