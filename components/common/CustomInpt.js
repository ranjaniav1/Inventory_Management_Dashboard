"use client";

import { forwardRef } from "react";
import { Input } from "@/components/ui/input";



const CustomInput = forwardRef(
    ({ disabled, type = "text", value, placeholder, required = false, onChange, className }, ref) => {
        return (
            <Input
                type={type}
                value={value}
                placeholder={placeholder}
                required={required}
                onChange={onChange}
                ref={ref}
                className={`bg-[var(--card)] !bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)] transition-colors duration-200 p-4${className}`}

                disabled={disabled}
            />
        );
    }
);

CustomInput.displayName = "CustomInput";

export default CustomInput;
