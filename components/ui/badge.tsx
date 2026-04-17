import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Bauhaus: rectangular, uppercase, tracked
const badgeVariants = cva(
  "inline-flex items-center border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest transition-colors",
  {
    variants: {
      variant: {
        default:     "border-black bg-black text-white",
        outline:     "border-[#E5E5E5] bg-white text-[#5A5A5A]",
        gold:        "border-[#C9A84C] bg-[#C9A84C] text-black",
        sector:      "border-[#E5E5E5] bg-white text-[#5A5A5A]",
        secondary:   "border-[#E5E5E5] bg-[#F7F7F7] text-[#5A5A5A]",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
