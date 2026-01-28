import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Checkbox.module.scss';

import type { Props, AS } from './Checkbox.types';

const classnameDefault = 'ui-checkbox';

function Checkbox<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'input', className, id, label, labelPosition, variant, size, ...restProps } = props;

  const modifiers = {
    variant: variant && styles[`variant-${variant}`],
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
      {labelPosition === 'left' && <label htmlFor={id}>{label}</label>}
      <View as={as} {...restProps} type="checkbox" />
      {labelPosition === 'right' && <label htmlFor={id}>{label}</label>}
    </div>
  );
}

export { Checkbox };
