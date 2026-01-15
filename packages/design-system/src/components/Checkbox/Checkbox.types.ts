import type { ReactNode } from 'react';

import type { PolymorphicProps } from '@design-system/View';

export type AS = 'input' | React.ElementType;

export type OwnProps = {
  label?: ReactNode;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
