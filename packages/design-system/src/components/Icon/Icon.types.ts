import type { PolymorphicProps } from '@design-system/components/View';

import type { IconName } from './icons';

export type AS = 'div' | React.ElementType;

export type OwnProps = {
  icon: IconName;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
