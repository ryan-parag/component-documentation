import { Avatar as AvatarBase } from '@base-ui/react/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge tailwind classes without conflicts
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const avatarVariants = cva(
  "inline-flex size-12 items-center justify-center overflow-hidden rounded-full bg-[var  (--color-data-gray-shade-1,#6D6D6D)] align-middle text-base font-medium text-brand-oc-black select-none border border-[var(--color-data-gray-tint-1,#D1D1D1)]",
  {
    variants: {
      size: {
        sm: 'h-8 w-8 text-sm',
        md: 'h-10 w-10 text-base',
        lg: 'h-12 w-12 text-lg',
        xl: 'h-16 w-16 text-2xl',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export function Avatar({ className, size, src, text }: { className?: string; size?: string; src?: string, text?: string }) {
  return(
    <AvatarBase.Root className={cn(avatarVariants({ size, className }))}>
      <AvatarBase.Image
        src={src}
        width="120"
        height="120"
        className="size-full object-cover"
      />
      <AvatarBase.Fallback className="flex size-full items-center justify-center bg-[var(--color-background-gray,#E6E6E6)] text-brand-oc-black">
        {text ? text : 'OC'}
      </AvatarBase.Fallback>
    </AvatarBase.Root>
  )
}