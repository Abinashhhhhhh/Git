import * as React from 'react';
import { cn } from '@/utils/cn';

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  className?: string;
  as?: React.ElementType;
}

export function SectionTitle({
  title,
  subtitle,
  eyebrow,
  align = 'center',
  className,
  as: Comp = 'div',
}: SectionTitleProps) {
  return (
    <Comp
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          {subtitle}
        </p>
      )}
    </Comp>
  );
}
