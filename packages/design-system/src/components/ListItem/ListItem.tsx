import { View } from '@design-system/components/View';
import { createClassName } from '@design-system/utils/classname';

import styles from './ListItem.module.scss';
import type { Props, AS } from './ListItem.types';

import { Item } from './Item';

const classnameDefault = 'ui-list-item';

function ListItem<T extends React.ElementType = AS>(props: Props<T>) {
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

ListItem.Item = Item;

export { ListItem };
