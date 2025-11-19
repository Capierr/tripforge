import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-standard-primary text-white hover:bg-opacity-90",
        secondary: "bg-standard-secondary text-white hover:bg-opacity-90",
        accent: "bg-standard-accent text-white hover:bg-opacity-90",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        outline: "border-2 border-standard-primary text-standard-primary hover:bg-standard-primary hover:text-white",
        ghost: "hover:bg-gray-100 text-gray-900",
        link: "text-standard-primary underline-offset-4 hover:underline",
        crazy: "bg-crazy-danger text-white border-2 border-white hover:bg-opacity-90",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-12 px-8",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
