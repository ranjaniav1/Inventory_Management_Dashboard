"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function CustomDialog({
  triggerText = "Open Dialog",
  triggerIcon: TriggerIcon,
  title = "Dialog Title",
  children,
  onOpenChange,
  defaultOpen = false,
  triggerVariant = "default",
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);

  function handleOpenChange(val) {
    setOpen(val);
    if (onOpenChange) onOpenChange(val);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant={triggerVariant}>
          {TriggerIcon && <TriggerIcon className="mr-2 h-4 w-4" />}
          {triggerText}
        </Button>
      </DialogTrigger>

      <DialogContent className={`max-w-lg ${className}`}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {/* ✅ Injected custom content */}
        <div className="mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
