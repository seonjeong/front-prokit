import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './FormGroup.module.scss';

import type { Props, AS } from './Title.types';

const classnameDefault = 'title';

function Title<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', className, children, right, ...restProps } = props;

  const modifiers = {};

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return (
    <View as={as} className={classname} {...restProps}>
      <div className={styles['title-content']}>{children}</div>
      {right && <div className={styles['title-right']}>{right}</div>}
    </View>
  );
}

export { Title };
