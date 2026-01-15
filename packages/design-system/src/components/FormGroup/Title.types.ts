import type { PolymorphicProps } from '@design-system/View';

export type AS = 'div' | React.ElementType;

export type OwnProps = {
  right?: React.ReactNode;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
