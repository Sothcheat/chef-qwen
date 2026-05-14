import type { ButtonHTMLAttributes } from "react";
import { cn } from "../libs/utils";

type ButtonVariant = "primary" | "secondary" | "danger" | "warning" | "ghost";
type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
}

export default function Button({
    children,
    variant = "primary",
    size = "default",
    className,
    ...rest
}: ButtonProps) {
    const baseStyle =
        "inline-flex items-center justify-center font-[Inter] text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none";

    const variants: Record<ButtonVariant, string> = {
        primary: "bg-[#D17557] text-[#FAFAF8] hover:bg-[#D17557]/80",
        secondary: "bg-[#141413] text-[#FAFAF8] hover:bg-[#141413]/80",
        danger: "bg-red-400 text-white hover:bg-red-400/80",
        warning: "bg-amber-500 text-white hover:bg-amber-500/90",
        ghost: "bg-transparent text-[#141413] hover:bg-gray-100",
    };

    const sizes: Record<ButtonSize, string> = {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10 p-0",
    };

    return (
        <button
            className={cn(baseStyle, variants[variant], sizes[size], className)}
            {...rest}
        >
            {children}
        </button>
    );
}
