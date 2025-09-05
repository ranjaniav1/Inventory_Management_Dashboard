"use client";

import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Edit, Trash2 } from "lucide-react";



export default function CustomTable({ data, onEdit, onDelete }) {
    const [expandedRow, setExpandedRow] = useState(null);

    if (!data || data.length === 0) {
        return <p className="text-center text-gray-500">No data available</p>;
    }

    // Dynamically extract column names from first object
    const columns = Object.keys(data[0]);

    return (
        <div className="w-full overflow-x-auto rounded-lg border border-[var(--border)] shadow">
            <Table>
                <TableHeader>
                    <TableRow className="bg-[var(--card)] text-[var(--card-foreground)]">
                        <TableHead />
                        {columns.map((col) => (
                            <TableHead key={col} className="capitalize">
                                {col}
                            </TableHead>
                        ))}
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {data.map((row, rowIndex) => (
                        <>
                            <TableRow
                                key={rowIndex}
                                className="cursor-pointer hover:bg-[var(--muted)] transition-colors"
                                onClick={() =>
                                    setExpandedRow(expandedRow === rowIndex ? null : rowIndex)
                                }
                            >
                                <TableCell>
                                    {expandedRow === rowIndex ? (
                                        <ChevronDown className="w-4 h-4" />
                                    ) : (
                                        <ChevronRight className="w-4 h-4" />
                                    )}
                                </TableCell>

                                {columns.map((col) => (
                                    <TableCell key={col}>{String(row[col])}</TableCell>
                                ))}

                                <TableCell className="flex gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEdit?.(row);
                                        }}
                                    >
                                        <Edit className="h-4 w-4 text-[var(--primary)]" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete?.(row);
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                                    </Button>
                                </TableCell>
                            </TableRow>

                            {/* Collapsible Row */}
                            {expandedRow === rowIndex && (
                                <TableRow className="bg-[var(--muted)]">
                                    <TableCell colSpan={columns.length + 2}>
                                        <pre className="text-sm p-2 rounded-md overflow-x-auto bg-[var(--card)] text-[var(--card-foreground)]">

                                            {JSON.stringify(row, null, 2)}
                                        </pre>
                                    </TableCell>
                                </TableRow>
                            )}
                        </>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
