import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button Component — Literary Precision
 * 
 * Geometry: Crisp corners (rounded-sm = 4px), not pillowy
 * Typography: Medium weight, readable
 * Colors: Literary palette (burgundy primary, charcoal default)
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-burgundy/30 focus-visible:ring-offset-1",
  {
    variants: {
      variant: {
        default: "bg-charcoal text-white hover:bg-walnut",
        primary: "bg-burgundy text-white hover:bg-burgundy/90",
        destructive:
          "bg-error text-white hover:bg-error/90 focus-visible:ring-error/30",
        outline:
          "border border-linen bg-white text-charcoal hover:bg-parchment hover:border-stone",
        secondary:
          "bg-parchment text-charcoal hover:bg-linen",
        ghost:
          "text-charcoal hover:bg-parchment",
        link: "text-burgundy underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-sm gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-sm px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  type = "button",
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
  )
}

export { Button, buttonVariants }
