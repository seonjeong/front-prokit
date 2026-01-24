import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'input';

type Status = 'success' | 'error';

export type OwnProps = {
  status?: Status;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
