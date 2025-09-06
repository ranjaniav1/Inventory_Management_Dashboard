"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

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


      <DialogContent className={`max-w-lg ${className}`}>
        <DialogHeader className="flex justify-between items-center">
          <DialogTitle>{title}</DialogTitle>

         
        </DialogHeader>

        <div className="mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
