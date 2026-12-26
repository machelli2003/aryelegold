import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva("btn disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0", {
  variants: {
    variant: {
      primary: "bg-charcoal text-ivory hover:bg-champagne hover:text-charcoal",
      gold: "bg-champagne text-charcoal hover:bg-ivory",
      outline: "border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal",
      outlineDark: "border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-ivory",
    },
  },
  defaultVariants: { variant: "primary" },
});
type Props = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };
export function Button({ className, variant, asChild, ...props }: Props) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant }), className)} {...props} />;
}
