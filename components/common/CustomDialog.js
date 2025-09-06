"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function CustomDialog({
  triggerText,
  triggerIcon: TriggerIcon,
  title = "Dialog Title",
  children,
  open: controlledOpen,
  onOpenChange,
  triggerVariant = "default",
  className = "",
}) {
  const isControlled = controlledOpen !== undefined;
  const [open, setOpen] = useState(false);

  const currentOpen = isControlled ? controlledOpen : open;

  const handleOpenChange = (val) => {
    if (!isControlled) setOpen(val);
    if (onOpenChange) onOpenChange(val);
  };

  return (
    <Dialog open={currentOpen} onOpenChange={handleOpenChange}>
      {/* Render trigger only if triggerText or triggerIcon is provided */}
      {(triggerText || TriggerIcon) && (
        <DialogTrigger asChild>
          <Button variant={triggerVariant}>
            {TriggerIcon && <TriggerIcon className="mr-2 h-4 w-4" />}
            {triggerText}
          </Button>
        </DialogTrigger>
      )}

      <DialogContent className={`max-w-lg ${className}`}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
