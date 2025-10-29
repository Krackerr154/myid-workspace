import React from 'react';

const chipVariants = {
  base: 'inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 backdrop-blur-sm',
  variant: {
    default: 'bg-secondary/80 text-secondary-foreground border border-border/50',
    primary: 'bg-gradient-to-r from-primary/20 to-blue-500/20 text-primary border border-primary/30 shadow-sm shadow-primary/20',
    muted: 'bg-muted/50 text-muted-foreground border border-border/30',
    interactive: 'bg-secondary/80 text-secondary-foreground hover:bg-primary/20 hover:text-primary hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 cursor-pointer border border-border/50 hover:scale-105 active:scale-95',
  },
  size: {
    default: 'px-3 py-1.5 text-sm',
    sm: 'px-2.5 py-1 text-xs',
    xs: 'px-2 py-0.5 text-xs',
  },
};

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'muted' | 'interactive';
  size?: 'default' | 'sm' | 'xs';
  icon?: string;
}

const Chip = React.forwardRef<HTMLSpanElement, ChipProps>(
  ({ className = '', variant = 'default', size = 'default', icon, children, ...props }, ref) => {
    const classes = [
      chipVariants.base,
      chipVariants.variant[variant],
      chipVariants.size[size],
      className,
    ].filter(Boolean).join(' ');

    return (
      <span
        className={classes}
        ref={ref}
        {...props}
      >
        {icon && <span aria-hidden="true">{icon}</span>}
        {children}
      </span>
    );
  }
);
Chip.displayName = 'Chip';

export { Chip, chipVariants };
