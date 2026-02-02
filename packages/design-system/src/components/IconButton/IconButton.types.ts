import type { PolymorphicProps } from '@design-system/components/View';
import type { IconName } from '@design-system/components/Icon';

export type AS = 'button' | 'a' | React.ElementType;

export type OwnProps = {
  icon: IconName;
};

export type Props<T extends React.ElementType = AS> = PolymorphicProps<T, OwnProps>;
