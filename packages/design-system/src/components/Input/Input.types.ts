import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'input';

type Status = 'success' | 'error';

export type OwnProps = {
  shape?: 'default' | 'normal';
  variant?: 'reverse';
  status?: Status;
  size?: 'large';
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
