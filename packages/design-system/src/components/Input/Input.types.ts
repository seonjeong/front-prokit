import type { PolymorphicProps } from '@design-system/View';

export type AS = 'input';

export type OwnProps = {};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
