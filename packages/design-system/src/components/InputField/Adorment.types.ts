import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'div' | React.ElementType;

type Position = 'start' | 'end';

export type OwnProps = {
  position?: Position;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
