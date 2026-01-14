export type Props<T extends React.ElementType = 'div', P = {}> = {
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, keyof P | 'as'> &
  P;
