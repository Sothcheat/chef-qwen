import type { ButtonHTMLAttributes } from "react";
import { cn } from "../libs/utils";

type ButtonVariant = "add-ingredient" | "get-recipe";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}

export default function Button({ children, variant = "add-ingredient", className, ...rest }: ButtonProps) {
    const baseStyle =
        "font-[Inter] w-full sm:w-auto sm:min-w-28 sm:max-w-xs text-[#FAFAF8] text-sm font-medium rounded-md truncate";

    const variants: Record<ButtonVariant, string> = {
        "add-ingredient":
            "before:content-['+'] before:mr-1 bg-[#141413] px-[35.5px] py-2.25 ",
        "get-recipe": "bg-[#D17557] px-4.25 py-2.25",
    };

    return (
        <button className={cn(
            "hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
            baseStyle,
            variants[variant],
            className
        )} {...rest}>
            {children}
        </button>
    );
}
