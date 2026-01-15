import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'div' | React.ElementType;

export type OwnProps = {
  right?: React.ReactNode;
  title?: React.ReactNode;
  bottom?: React.ReactNode;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
