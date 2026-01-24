import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Input.module.scss';

import type { Props, AS } from './Input.types';

const classnameDefault = 'ui-input';

function Input<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'input', className, status, ...restProps } = props;

  const modifiers = {
    status: status && styles[`status-${status}`],
  };

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return (
    <div className={classname}>
      <View as={as} {...restProps} />
    </div>
  );
}

export { Input };
