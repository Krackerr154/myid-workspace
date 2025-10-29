import React from 'react';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface KickerProps {
  children: React.ReactNode;
  className?: string;
}

const Kicker = React.forwardRef<HTMLSpanElement, KickerProps>(
  ({ children, className }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-block text-sm font-medium uppercase tracking-wider text-primary',
          className
        )}
      >
        {children}
      </span>
    );
  }
);
Kicker.displayName = 'Kicker';

export { Kicker };
