import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, options, placeholder, id, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;

    return (
      <div className="flex w-full flex-col gap-1.5 text-left">
        {label ? (
          <label htmlFor={selectId} className="text-sm font-semibold text-[#191B25]">
            {label}
          </label>
        ) : null}
        <select
          ref={ref}
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            'cl-mechanical min-h-11 w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm font-normal text-[#191B25]',
            'focus:border-[#0047FF] focus:bg-white focus:ring-2 focus:ring-[#0047FF]/15 focus:outline-none',
            error ? 'border-[#BA1A1A] bg-[#FFDAD6]/30' : 'border-[#D5D7E6]',
            'disabled:cursor-not-allowed disabled:bg-[#F4F6FC] disabled:text-[#747688]',
            className,
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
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

Select.displayName = 'Select';
