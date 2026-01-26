import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './InputField.module.scss';

import type { Props, AS } from './InputField.types';

import { Adorment } from './Adorment';

const classnameDefault = 'ui-input-field';

function InputField<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', className, ...restProps } = props;

  const modifiers = {};

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return <View as={as} className={classname} {...restProps} />;
}

InputField.Adorment = Adorment;

export { InputField };
