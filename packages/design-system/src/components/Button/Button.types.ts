import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'button' | 'a';

export type OwnProps = {
  shape?: 'default';
  pill?: boolean;
  variant?: 'primary' | 'secondary' | 'tertiary';
  // size?: 'middle' | 'small';
  block?: boolean;
  // align?: 'left' | 'center' | 'right';
};

export type Props<T extends React.ElementType = AS> = PolymorphicProps<T, OwnProps>;
