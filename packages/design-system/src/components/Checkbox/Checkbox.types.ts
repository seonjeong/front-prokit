import type { ReactNode } from 'react';

import type { PolymorphicProps } from '@design-system/components/View';

export type AS = 'input' | React.ElementType;

type LabelPosition = 'left' | 'right';

export type OwnProps = {
  label?: ReactNode;
  labelPosition?: LabelPosition;
};

export type Props<T extends React.ElementType> = PolymorphicProps<T, OwnProps>;
