import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className="flex w-full flex-col gap-1.5 text-left">
        {label ? (
          <label htmlFor={inputId} className="text-sm font-semibold text-[#FAFAFA]">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            'cl-mechanical min-h-11 w-full rounded-xl border bg-[#09090B] px-3.5 py-2.5 text-sm font-normal text-[#FAFAFA] placeholder:text-[#71717A]',
            'focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 focus:outline-none',
            error ? 'border-[#EF4444]/60 bg-[#EF4444]/10' : 'border-white/[0.12]',
            'disabled:cursor-not-allowed disabled:bg-[#111114] disabled:text-[#71717A]',
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium text-[#FCA5A5]">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-[#71717A]">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
