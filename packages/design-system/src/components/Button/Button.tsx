import { View } from '@design-system/View';

import styles from './Button.module.scss';

import type { Props, AS } from './Button.types';

function Button<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'button', ...restProps } = props;
  return <View as={as} {...restProps} />;
}

export { Button };
