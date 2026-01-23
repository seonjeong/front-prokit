export type Props<T extends React.ElementType = 'div'> = {
  as?: T;
} & React.ComponentPropsWithoutRef<T>;

export type PolymorphicProps<T extends React.ElementType = 'div', P = {}> = Props<T> & P;
