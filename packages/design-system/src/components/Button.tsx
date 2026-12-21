import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#5B45F5] text-[#FFFFFF] border border-[#5B45F5] shadow-[0_1px_2px_rgba(91,69,245,0.25),0_8px_20px_-8px_rgba(91,69,245,0.45)] hover:bg-[#4C36E0] hover:border-[#4C36E0]',
  secondary:
    'bg-[#EEEBFF] text-[#4C36E0] border border-[#5B45F5]/15 hover:bg-[#E4DFFF] hover:text-[#4C36E0]',
  outline:
    'bg-[#FFFFFF] text-[#14172B] border border-[#E4E6F0] shadow-[0_1px_2px_rgba(20,23,43,0.04)] hover:border-[#5B45F5]/35 hover:text-[#4C36E0] hover:bg-[#F4F2FF]',
  ghost:
    'bg-transparent text-[#5B6178] border border-transparent hover:bg-[#F4F2FF] hover:text-[#14172B]',
  danger: 'bg-[#E5484D] text-[#FFFFFF] border border-[#E5484D] shadow-sm hover:bg-[#D13B40]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-3.5 py-2 text-xs',
  md: 'min-h-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      leftIcon,
      children,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={cn(
          'cl-focusable cl-mechanical inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold select-none',
          'disabled:cursor-not-allowed disabled:opacity-50',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
      </button>
    );
  },
);

Button.displayName = 'Button';
