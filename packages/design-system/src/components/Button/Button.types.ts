import type { PolymorphicProps } from '@design-system/View';

export type AS = 'button' | 'a';

export type OwnProps = {};

export type Props<T extends React.ElementType = AS> = PolymorphicProps<T, OwnProps>;
