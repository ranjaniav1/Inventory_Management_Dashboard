"use client";

import { forwardRef } from "react";
import { Input } from "@/components/ui/input";

const CustomInput = forwardRef(
  ({ disabled, type = "text", name,value, placeholder, required = false, onChange, className }, ref) => {
    return (
      <Input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={onChange}
        ref={ref}
        disabled={disabled}
        className={`
          bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--card-border)]
          focus:border-[var(--primary)] focus:ring-[var(--primary)]
          placeholder:text-[var(--muted-foreground)]
          rounded-md transition-colors duration-200
          ${className}
        `}
      />
    );
  }
);

CustomInput.displayName = "CustomInput";
export default CustomInput;
