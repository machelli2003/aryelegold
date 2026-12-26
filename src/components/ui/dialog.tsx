import * as React from "react";
import * as D from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;
export function DialogContent({ className, children, ...props }: React.ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-charcoal-deep/95" />
      <D.Content className={cn("fixed inset-0 z-50 flex flex-col overflow-y-auto outline-none", className)} {...props}>{children}</D.Content>
    </D.Portal>
  );
}
