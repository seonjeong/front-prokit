import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Textarea.module.scss';

import type { Props, AS } from './Textarea.types';

const classnameDefault = 'ui-textarea';

function Textarea<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'textarea', className, ...restProps } = props;

  const modifiers = {};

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

export { Textarea };
