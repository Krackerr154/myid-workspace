import React from 'react';
import { Kicker } from './Kicker';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface HeroProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  className?: string;
}

const Hero = React.forwardRef<HTMLElement, HeroProps>(
  ({ title, subtitle, kicker, className }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          'relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-background via-background/95 to-background py-24 md:py-40',
          className
        )}
        aria-labelledby="hero-title"
      >
        {/* Animated background gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container relative mx-auto px-4 text-center">
          <div className="mx-auto max-w-4xl space-y-8 animate-fade-in">
            {kicker && (
              <Kicker className="inline-block animate-slide-up">{kicker}</Kicker>
            )}
            <h1
              id="hero-title"
              className="gradient-text text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl animate-slide-up"
              style={{ animationDelay: '0.1s' }}
            >
              {title}
            </h1>
            {subtitle && (
              <p className="text-xl text-muted-foreground md:text-2xl max-w-2xl mx-auto leading-relaxed animate-slide-up"
                 style={{ animationDelay: '0.2s' }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }
);
Hero.displayName = 'Hero';

export { Hero };
