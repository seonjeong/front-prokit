// import styles from './View.module.scss';

import type { Props } from './View.types';

function View<T extends React.ElementType = 'div'>(props: Props<T>) {
  const { as, ...restProps } = props;
  const Component = as || 'div';

  return <Component {...restProps} />;
}

export { View };
