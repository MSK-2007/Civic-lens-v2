import React from 'react';
import { cn } from '../utils/cn.js';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="inline-flex cursor-pointer items-start gap-2.5 text-sm font-medium text-[#FAFAFA]"
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className={cn(
              'mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border border-white/20 bg-[#09090B] accent-[#2563EB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 disabled:cursor-not-allowed disabled:opacity-50',
              error && 'border-[#EF4444]',
              className,
            )}
            {...props}
          />
          {label ? <span className="leading-snug">{label}</span> : null}
        </label>
        {error ? (
          <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
