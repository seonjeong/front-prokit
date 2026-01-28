import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './InputField.module.scss';

import type { Props, AS } from './InputField.types';

const classnameDefault = 'adorment';

function Adorment<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', className, position = 'start', ...restProps } = props;

  const modifiers = {
    position: position && styles[`position-${position}`],
  };

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return <View as={as} className={classname} {...restProps} />;
}

export { Adorment };
