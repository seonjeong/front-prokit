import { View } from '@design-system/components/View';

import { createClassName } from '@design-system/utils/classname';
import styles from './Icon.module.scss';

import type { Props, AS } from './Icon.types';

import { icons } from './icons';

const classnameDefault = 'ui-icon';

function Icon<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'div', className, icon, reverse, ...restProps } = props;

  const modifiers = {
    reverse: reverse && styles.reverse,
  };

  const classname = createClassName({
    styles,
    baseName: classnameDefault,
    modifiers,
    className,
  });

  const IconImg = icons[icon];

  if (!IconImg) return null;

  return (
    <View as={as} className={classname} {...restProps}>
      <img src={IconImg} alt={icon} />
    </View>
  );
}

export { Icon };
