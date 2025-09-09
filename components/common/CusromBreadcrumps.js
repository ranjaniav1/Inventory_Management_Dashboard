"use client";
import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
    BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import CustomButton from "./CustomButton";

/**
 * Reusable Breadcrumbs component using shadcn/ui.
 * - `items`: array of { label, href? }
 * - `title`: optional heading text
 * - `actions`: array of { label, icon?, onClick, variant?, size? }
 */
export default function Breadcrumbs({ items = [], title, actions = [] }) {
    return (
        <div className="mb-6 w-full">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 rounded-lg  px-5 py-4 shadow-sm bg-[var(--card)] ">
                {/* Left: Title + Breadcrumbs */}
                <div className="flex flex-col gap-1">
                    {title && (
                        <h1 className="text-2xl font-semibold text-[var(--foreground)]">
                            {title}
                        </h1>
                    )}
                    <Breadcrumb>
                        <BreadcrumbList>
                            {items.map((crumb, idx) => {
                                const isLast = idx === items.length - 1;
                                return (
                                    <React.Fragment key={idx}>
                                        <BreadcrumbItem>
                                            {isLast || !crumb.href ? (
                                                <BreadcrumbPage className="flex items-center gap-1 text-[var(--foreground)] font-medium">
                                                    {idx === 0 && <Home size={16} />}
                                                    {crumb.label}
                                                </BreadcrumbPage>
                                            ) : (
                                                <BreadcrumbLink asChild>
                                                    <Link
                                                        href={crumb.href}
                                                        className="flex items-center gap-1 hover:text-[var(--primary)] transition-colors"
                                                    >
                                                        {idx === 0 && <Home size={16} />}
                                                        {crumb.label}
                                                    </Link>
                                                </BreadcrumbLink>
                                            )}
                                        </BreadcrumbItem>
                                        {!isLast && <BreadcrumbSeparator />}
                                    </React.Fragment>
                                );
                            })}
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>

                {/* Right: Action Buttons */}
                {actions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {actions.map((action, idx) => (
                            <CustomButton
                                key={idx}
                                label={action.label}
                                icon={action.icon}
                                onClick={action.onClick}
                                variant={action.variant || "default"}
                                size={action.size || "sm"}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
