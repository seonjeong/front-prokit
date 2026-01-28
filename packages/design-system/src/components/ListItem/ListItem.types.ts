import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'div' | React.ElementType;

export type OwnProps = {
  shape?: 'default';
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
