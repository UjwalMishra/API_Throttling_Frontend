import React from "react";
import SpinnerIcon from "../icons/Spinner.svg?react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className = "", variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
        const baseStyles = "inline-flex items-center justify-center rounded-lg font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

        const variants: Record<ButtonVariant, string> = {
            primary: "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md",
            secondary: "bg-slate-900 text-white hover:bg-slate-800",
            outline: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300",
            ghost: "text-slate-400 hover:text-slate-600 hover:bg-slate-100 shadow-none active:scale-100",
            danger: "bg-rose-500 text-white hover:bg-rose-600 hover:shadow-md",
        };

        const sizes: Record<ButtonSize, string> = {
            sm: "px-3 py-1.5 text-xs",
            md: "px-4 py-2 text-sm",
            lg: "px-6 py-2.5 text-base",
        };

        const variantStyles = variants[variant];
        const sizeStyles = sizes[size];

        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
                {...props}
            >
                {isLoading ? (
                    <>
                        <SpinnerIcon className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" />
                        Loading...
                    </>
                ) : (
                    children
                )}
            </button>
        );
    }
);

Button.displayName = "Button";

export default Button;
