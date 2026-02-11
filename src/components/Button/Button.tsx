import React from 'react';
import { Button as BaseButton, ButtonProps as BaseButtonProps } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge tailwind classes without conflicts
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const buttonVariants = cva(
  "relative inline-flex items-center justify-center font-roboto font-normal rounded-none transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink focus:ring-2 focus:ring-offset-2 focus:ring-brand-pink disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none after:content-[''] after:absolute after:inset-0 after:rounded-none after:bg-black after:transition-opacity after:opacity-0",
  {
    variants: {
      variant: {
        default: 'bg-[var(--primary-brand-oc-pink,#D40F7D)] text-white hover:after:opacity-20',
        secondary: 'bg-[var(--primary-brand-oc-black,#000)] text-white hover:after:opacity-20',
        outline: 'bg-transparent border border-[var(--primary-brand-oc-black,#000000)] text-[var(--primary-brand-oc-black,#000000)] hover:bg-[var(--primary-brand-oc-black,#000)] hover:text-white',
        borderless: 'bg-transparent border border-transparent text-[var(--primary-brand-oc-black,#000000)] hover:bg-[var(--primary-brand-oc-black,#000)] hover:text-white',
        inverse: 'bg-transparent border border-transparent text-white hover:bg-white hover:text-[var(--primary-brand-oc-black,#000)]',
        outlineInverse: 'bg-transparent border border-white text-white hover:bg-white hover:text-[var(--primary-brand-oc-black,#000)]',
      },
      size: {
        sm: 'px-3 py-2 text-sm',
        md: 'px-4 py-2.5 text-base',
        lg: 'px-6 py-3 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface ButtonProps 
  extends BaseButtonProps, 
    VariantProps<typeof buttonVariants> {
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {

    return (
      <BaseButton
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

