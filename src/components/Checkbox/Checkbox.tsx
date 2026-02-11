import { Checkbox as CheckboxBase } from '@base-ui/react/checkbox';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import * as React from 'react';

/**
 * Utility to merge tailwind classes without conflicts
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const checkboxVariants = cva(
  "flex items-center gap-2 text-base text-primary-brand-oc-black disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: 'px-0 py-0',
        box: 'transition px-2 py-3 border border-[var(--color-data-gray-shade-1,#6D6D6D)] hover:border-[var(--primary-brand-oc-pink,#D40F7D)] rounded-none disabled:cursor-not-allowed disabled:pointer-events-none',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export function Checkbox({ label, disabled, checked, variant, className }: { label: string, disabled?: boolean, checked?: boolean, variant?: string, className?: string }) {
  return (
    <div className="group">
      <label id={label} aria-labelledby={label} name={label} label={label} className={cn(checkboxVariants({ variant, className }))}>
        <CheckboxBase.Root
          disabled={disabled}
          checked={checked}
          className="relative flex size-5 items-center justify-center rounded-none cursor-pointer border data-[unchecked]:border-[var(--color-data-gray-shade-1,#6D6D6D)] data-[checked]:bg-[var(--primary-brand-oc-pink,#D40F7D)] data-[disabled]:border-[var(--color-data-gray-shade-1,#6D6D6D)] data-[disabled]:bg-black/20 data-[checked]:border-[var(--primary-brand-oc-pink,#D40F7D)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:bg-[var(--color-data-gray-shade-1,#6D6D6D)] group-focus:ring-2 ring-primary-brand-oc-pink focus:outline-none"
        >
          <span className="transition absolute top-0 bottom-0 left-0 right-0 bg-black opacity-0 group-hover:opacity-10 data-[disabled]:hidden" />
          <span className="transition absolute top-0 bottom-0 left-0 right-0 data-[checked]:bg-[var(--primary-brand-oc-pink,#D40F7D)]" />
          <CheckboxBase.Indicator className="flex text-white data-[disabled]:text-black/70 data-[unchecked]:hidden">
            <CheckIcon className="size-3" />
          </CheckboxBase.Indicator>
        </CheckboxBase.Root>
        {label}
      </label>
    </div>
  );
}

function CheckIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg {...props} width="12" height="9" viewBox="0 0 12 9" fill="none">
      <path d="M11.8547 1.0848L10.9136 0.146569C10.7187 -0.0477426 10.4014 -0.0490232 10.205 0.143761L4.30235 5.93454L1.80554 3.44516C1.61065 3.25085 1.29338 3.24957 1.0969 3.44231L0.148199 4.37303C-0.0482736 4.56577 -0.0495681 4.87956 0.145359 5.07391L3.93621 8.85343C4.1311 9.04774 4.44838 9.04902 4.64485 8.85624L11.8519 1.78568C12.0483 1.5929 12.0495 1.27911 11.8547 1.0848Z" fill="currentcolor"/>
    </svg>
  );
}