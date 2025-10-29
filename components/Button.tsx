import React from 'react';

const buttonVariants = {
  base: 'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95',
  variant: {
    default: 'bg-gradient-to-r from-primary to-blue-500 text-primary-foreground hover:shadow-lg hover:shadow-primary/50 shadow-md',
    outline: 'border-2 border-border bg-transparent hover:bg-primary/10 hover:border-primary hover:text-primary backdrop-blur-sm',
    ghost: 'hover:bg-accent/50 hover:text-accent-foreground backdrop-blur-sm',
    link: 'text-primary underline-offset-4 hover:underline hover:text-primary/80',
  },
  size: {
    default: 'h-11 px-5 py-2',
    sm: 'h-9 px-4 text-xs',
    lg: 'h-12 px-8 text-base',
    icon: 'h-11 w-11',
  },
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
    const classes = [
      buttonVariants.base,
      buttonVariants.variant[variant],
      buttonVariants.size[size],
      className,
    ].filter(Boolean).join(' ');

    return (
      <button
        className={classes}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
