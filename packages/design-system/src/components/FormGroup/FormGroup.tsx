import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './FormGroup.module.scss';

import { Title } from './Title';

import type { Props, AS } from './FormGroup.types';

const classnameDefault = 'ui-form-group';

function FormGroup<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', className, title, children, right, bottom, ...restProps } = props;

  const modifiers = {};

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return (
    <View as={as} className={classname} {...restProps}>
      {title}
      {children && (
        <div className={styles.box}>
          <div className={styles.content}>{children}</div>
          {right && <div className={styles.right}>{right}</div>}
        </div>
      )}
      {bottom && <div className={styles.bottom}>{bottom}</div>}
    </View>
  );
}

FormGroup.Title = Title;

export { FormGroup };
