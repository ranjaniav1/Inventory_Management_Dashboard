"use client";
import React from "react";
import { Button } from "@/components/ui/button";

/**
 * CustomButton: A reusable button for consistent styling across the project
 * Props:
 * - label: string (text on button)
 * - icon: React element (optional icon to show before label)
 * - variant: 'default' | 'primary' | 'secondary' | 'destructive' | 'outline' | etc.
 * - size: 'sm' | 'md' | 'lg' | 'icon'
 * - onClick: click handler
 * - className: extra tailwind classes
 * - ...props: other Button props
 */
export default function CustomButton({
    label,
    icon,
    variant = "secondary",
    size = "md",
    className = "",type,
    ...props
}) {
    return (
        <Button type={type}
            variant={variant}
            size={size}
            className={`flex items-center gap-2 p-2 rounded border cursor-pointer ${className}`}
            {...props}
        >
            {icon && <span className="flex items-center">{icon}</span>}
            {label}
        </Button>
    );
}
