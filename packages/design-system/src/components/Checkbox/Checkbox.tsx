import { View } from '@design-system/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Checkbox.module.scss';

import type { Props, AS } from './Checkbox.types';

const classnameDefault = 'ui-checkbox';

function Checkbox<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'input', className, id, label, ...restProps } = props;

  const modifiers = {};

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return (
    <div className={classname}>
      <View as={as} {...restProps} type="checkbox" />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export { Checkbox };
