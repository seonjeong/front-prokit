import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'button' | 'a' | React.ElementType;

export type OwnProps = {
  shape?: 'default';
  variant?: 'primary' | 'secondary' | 'tertiary';
  strong?: boolean;
  size?: 'small';
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
