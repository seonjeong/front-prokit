import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './ButtonLink.module.scss';

import type { Props, AS } from './ButtonLink.types';

const classnameDefault = 'ui-button-link';

function ButtonLink<T extends React.ElementType = AS>(props: Props<T>) {
  const {
    as = 'button',
    className,
    shape = 'default',
    variant,
    strong,
    size,
    ...restProps
  } = props;

  const modifiers = {
    shape: shape && styles[`shape-${shape}`],
    variant: variant && styles[`variant-${variant}`],
    strong: strong && styles.strong,
    size: size && styles[`size-${size}`],
  };

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return <View as={as} className={classname} {...restProps} />;
}

export { ButtonLink };
