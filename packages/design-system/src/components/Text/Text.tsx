import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Text.module.scss';

import type { Props, AS } from './Text.types';

const classnameDefault = 'ui-text';

function Text<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', variant, className, ...restProps } = props;

  const modifiers = {
    variant: variant && styles[`variant-${variant}`],
  };

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return <View as={as} className={classname} {...restProps} />;
}

export { Text };
