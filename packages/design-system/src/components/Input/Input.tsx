import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Input.module.scss';

import type { Props, AS } from './Input.types';

const classnameDefault = 'ui-input';

function Input<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'input', className, shape = 'default', status, size, ...restProps } = props;

  const modifiers = {
    shape: shape && styles[`shape-${shape}`],
    status: status && styles[`status-${status}`],
    size: size && styles[`size-${size}`],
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
