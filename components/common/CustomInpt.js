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
                className={className}
                disabled={disabled}
            />
        );
    }
);

CustomInput.displayName = "CustomInput";

export default CustomInput;
