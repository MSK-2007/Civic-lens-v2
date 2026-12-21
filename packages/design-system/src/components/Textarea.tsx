import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, rows = 4, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    return (
      <div className="flex w-full flex-col gap-1.5 text-left">
        {label ? (
          <label htmlFor={textareaId} className="text-sm font-semibold text-[#FAFAFA]">
            {label}
          </label>
        ) : null}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            'cl-mechanical w-full rounded-xl border bg-[#09090B] px-3.5 py-2.5 text-sm font-normal text-[#FAFAFA] placeholder:text-[#71717A]',
            'focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 focus:outline-none',
            error ? 'border-[#EF4444]/60' : 'border-white/[0.12]',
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

Textarea.displayName = 'Textarea';
