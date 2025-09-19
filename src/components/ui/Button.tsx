import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-all';
    
    const variants = {
      primary: 'text-neutral-900 bg-white hover:bg-white/90 rounded-full border-0',
      secondary: 'text-neutral-200 bg-white/5 hover:bg-white/10 rounded-full border border-white/10',
      ghost: 'text-neutral-200 hover:bg-white/10 rounded-full border border-white/10',
      outline: 'text-neutral-200 border border-white/10 hover:bg-white/5 rounded-full'
    };
    
    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base'
    };

    return (
      <button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
