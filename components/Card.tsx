import React from 'react';
import Link from 'next/link';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface CardProps {
  title: string;
  description: string;
  footer?: React.ReactNode;
  status?: 'active' | 'archived' | 'draft';
  link?: string;
  className?: string;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ title, description, footer, status, link, className }, ref) => {
    const content = (
      <div
        ref={ref}
        className={cn(
          'group relative flex h-full flex-col rounded-xl border border-border/50 bg-gradient-to-br from-card to-card/50 p-6 backdrop-blur-sm transition-all duration-300',
          link && 'card-hover cursor-pointer hover:border-primary/50 hover:bg-card/80',
          className
        )}
      >
        {/* Shine effect on hover */}
        {link && (
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-full group-hover:translate-x-full" style={{ transition: 'transform 0.6s ease' }} />
        )}
        
        <div className="relative flex-1 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            {status && (
              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-xs font-medium shadow-lg transition-all',
                  status === 'active' &&
                    'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30 shadow-emerald-500/20',
                  status === 'archived' &&
                    'bg-slate-500/20 text-slate-400 ring-1 ring-slate-500/30 shadow-slate-500/20',
                  status === 'draft' &&
                    'bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30 shadow-amber-500/20'
                )}
                aria-label={`Status: ${status}`}
              >
                {status}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
        {footer && <div className="relative mt-4 border-t border-border/50 pt-4">{footer}</div>}
      </div>
    );

    if (link) {
      return (
        <Link href={link} className="block h-full">
          {content}
        </Link>
      );
    }

    return content;
  }
);
Card.displayName = 'Card';

export { Card };
