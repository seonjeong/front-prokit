import { View } from '@design-system/components/View';
import { Icon } from '@design-system/components/Icon';

import { createClassName } from '@design-system/utils/classname';
import styles from './IconButton.module.scss';

import type { Props, AS } from './IconButton.types';

const classnameDefault = 'ui-icon-button';

function IconButton<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'button', className, icon, ...restProps } = props;

  const modifiers = {};

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  return (
    <View as={as} className={classname}>
      <Icon icon={icon} {...restProps} />
    </View>
  );
}

export { IconButton };
