import React from 'react';

const panelVariants = {
  base: 'rounded-xl border p-6 transition-all duration-300 backdrop-blur-sm',
  variant: {
    default: 'border-border/50 bg-gradient-to-br from-card to-card/50 hover:border-border hover:shadow-lg',
    muted: 'border-border/30 bg-muted/30 hover:bg-muted/40',
    accent: 'border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10',
  },
};

export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'muted' | 'accent';
}

const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  ({ className = '', variant = 'default', children, ...props }, ref) => {
    const classes = [
      panelVariants.base,
      panelVariants.variant[variant],
      className,
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Panel.displayName = 'Panel';

export { Panel, panelVariants };
