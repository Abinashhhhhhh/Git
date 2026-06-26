import * as React from 'react';
import { cn } from '@/utils/cn';
import { CONTAINER_WIDTH, DEFAULT_CONTAINER, SPACING } from '@/constants';

type ContainerSize = keyof typeof CONTAINER_WIDTH;

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  withPadding?: boolean;
  as?: React.ElementType;
}

export function Container({
  size = DEFAULT_CONTAINER,
  withPadding = true,
  as: Comp = 'div',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Comp
      className={cn(
        'mx-auto w-full',
        withPadding && SPACING.container.px,
        className,
      )}
      style={{ maxWidth: CONTAINER_WIDTH[size] }}
      {...props}
    >
      {children}
    </Comp>
  );
}
