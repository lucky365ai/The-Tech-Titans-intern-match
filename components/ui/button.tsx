import type * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(40,247,255,0.55)] hover:shadow-[0_0_40px_rgba(40,247,255,0.75)] font-semibold",
        secondary:
          "bg-secondary text-secondary-foreground rounded-full shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(199,124,255,0.45)] hover:shadow-[0_0_40px_rgba(199,124,255,0.65)] font-semibold",
        outline:
          "border-2 border-primary/50 bg-transparent text-primary rounded-full backdrop-blur-sm hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_20px_rgba(40,247,255,0.4)]",
        ghost: "text-foreground hover:bg-primary/10 rounded-full backdrop-blur-sm hover:text-primary",
        glass:
          "bg-card/60 backdrop-blur-xl border border-primary/30 text-foreground rounded-full shadow-md hover:shadow-xl hover:scale-105 active:scale-95 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(40,247,255,0.3)]",
        success:
          "bg-accent text-accent-foreground rounded-full shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(60,255,181,0.6)] hover:shadow-[0_0_40px_rgba(60,255,181,0.8)] font-semibold",
        destructive:
          "bg-destructive text-destructive-foreground rounded-full shadow-lg hover:shadow-2xl hover:scale-105 shadow-[0_0_25px_rgba(255,71,87,0.6)] hover:shadow-[0_0_40px_rgba(255,71,87,0.8)]",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary/80",
      },
      size: {
        default: "h-11 px-4 sm:px-8 py-2.5 min-w-fit",
        sm: "h-9 px-3 sm:px-5 text-xs min-w-fit",
        lg: "h-13 px-6 sm:px-10 text-base min-w-fit",
        xl: "h-14 px-8 sm:px-12 text-lg min-w-fit",
        icon: "size-11 rounded-full",
        "icon-sm": "size-9 rounded-full",
        "icon-lg": "size-13 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }
