import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FFFFFF] text-[#09090B] border border-[#FFFFFF] shadow-[0_0_24px_rgba(255,255,255,0.14)] hover:bg-[#E4E4E7] hover:border-[#E4E4E7]',
  secondary:
    'bg-[#2563EB] text-[#FFFFFF] border border-[#2563EB] shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:bg-[#3B82F6] hover:border-[#3B82F6]',
  outline:
    'bg-[#141418] text-[#FAFAFA] border border-white/15 hover:border-white/35 hover:bg-[#1C1C22]',
  ghost:
    'bg-transparent text-[#A1A1AA] border border-transparent hover:bg-white/[0.06] hover:text-[#FAFAFA]',
  danger:
    'bg-[#EF4444]/15 text-[#FCA5A5] border border-[#EF4444]/35 hover:bg-[#EF4444] hover:text-[#FFFFFF]',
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
      loadingText,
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
          'cl-focusable cl-mechanical inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap select-none',
          'disabled:cursor-not-allowed disabled:opacity-55',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        ) : (
          leftIcon
        )}
        <span>{isLoading && loadingText ? loadingText : children}</span>
      </button>
    );
  },
);

Button.displayName = 'Button';
