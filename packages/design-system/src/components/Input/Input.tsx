import { View } from '@design-system/View';

import styles from './Input.module.scss';

import type { Props, AS } from './Input.types';

function Input<T extends React.ElementType = AS>(props: Props<T>) {
  const { as = 'input', ...restProps } = props;

  return (
    <div>
      <View as={as} {...restProps} />
    </div>
  );
}

export { Input };
