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
 * - Pass `items` as an array of { label, href }
 * - Pass `actions` as an array of { label, onClick, variant? } to show buttons on right
 */
export default function Breadcrumbs({ items = [], title, actions = [] }) {
    return (
        <div className="mb-5">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                {/* Left: Title + Breadcrumbs */}
                <div>
                    {title && <h1 className="text-lg font-semibold mb-2">{title}</h1>}
                    <Breadcrumb className="text-[var(--muted-foreground)]">
                        <BreadcrumbList>
                            {items.map((crumb, idx) => {
                                const isLast = idx === items.length - 1;
                                return (
                                    <React.Fragment key={idx}>
                                        <BreadcrumbItem>
                                            {isLast || !crumb.href ? (
                                                <BreadcrumbPage className="flex items-center gap-1 text-[var(--foreground)]">
                                                    {idx === 0 && <Home size={16} />}
                                                    {crumb.label}
                                                </BreadcrumbPage>
                                            ) : (
                                                <BreadcrumbLink asChild>
                                                    <Link
                                                        href={crumb.href}
                                                        className="flex items-center gap-1 hover:text-[var(--primary)]"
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
                <div className="flex gap-2">
                    {actions.map((action, idx) => (
                        <CustomButton
                            key={idx}
                            label={action.label}
                            icon={action.icon} //optional
                            onClick={action.onClick}
                            variant={action.variant || "default"}
                            size="sm"
                        />

                    ))}
                </div>
            </div>
        </div>
    );
}
