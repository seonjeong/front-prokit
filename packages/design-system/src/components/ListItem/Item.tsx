import { View } from '@design-system/components/View';
import { createClassName } from '@design-system/utils/classname';

import styles from './ListItem.module.scss';

import type { Props, AS } from './Item.types';

const classnameDefault = 'item';

function Item<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', className, children, left, right, variant, ...restProps } = props;

  const modifiers = {
    variant: variant && styles[`variant-${variant}`],
  };

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return (
    <View as={as} className={classname} {...restProps}>
      {left && <div className={styles.left}>{left}</div>}
      <div className={styles.content}>{children}</div>
      {right && <div className={styles.right}>{right}</div>}
    </View>
  );
}

export { Item };
