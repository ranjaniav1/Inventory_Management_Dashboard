import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";

/**
 * Reusable Breadcrumbs component using shadcn/ui.
 * - Pass `items` as an array of { label, href }
 * - If the last item has no href, it will be rendered as plain text (current page)
 */
export default function Breadcrumbs({ items = [], title }) {
    return (
        <div className="space-y-2">
            {title && <h4 className="text-lg font-semibold m-0">{title}</h4>}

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
                                            <Link href={crumb.href} className="flex items-center gap-1 hover:text-[var(--primary)]">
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
    );
}
