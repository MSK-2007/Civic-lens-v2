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
          <label htmlFor={textareaId} className="text-sm font-semibold text-[#191B25]">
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
            'cl-mechanical w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm font-normal text-[#191B25] placeholder:text-[#747688]',
            'focus:border-[#0047FF] focus:bg-white focus:ring-2 focus:ring-[#0047FF]/15 focus:outline-none',
            error ? 'border-[#BA1A1A] bg-[#FFDAD6]/30' : 'border-[#D5D7E6]',
            'disabled:cursor-not-allowed disabled:bg-[#F4F6FC] disabled:text-[#747688]',
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium text-[#BA1A1A]">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-[#747688]">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
