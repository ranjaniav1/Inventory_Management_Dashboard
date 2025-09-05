"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import formatDate from "@/app/utils/FormateDate";
import { getCellValue } from "@/app/utils/FormateCellValue";

export default function CustomTable({
  data,
  onEdit,
  onDelete,
  headings = [],
  page = 1,
  totalPages = 1,
  onPageChange,section
}) {
  if (!data || data.length === 0) {
    return <p className="text-center text-gray-500">No data available</p>;
  }

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[var(--border)] shadow">
      <Table>
        <TableHeader>
          <TableRow className="bg-[var(--card)] text-[var(--card-foreground)]">
            {headings.map((col) => (
              <TableHead key={col} className="capitalize">
                {col}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              className="hover:bg-[var(--muted)] transition-colors"
            >
              {headings.map((col) =>
                col === "Actions" ? (
                  <TableCell
                    key={`${rowIndex}-actions`}
                    className="flex gap-2"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit?.(row)}
                    >
                      <Edit className="h-4 w-4 text-[var(--primary)]" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete?.(row)}
                    >
                      <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                    </Button>
                  </TableCell>
                ) : (
                  <TableCell key={`${rowIndex}-${col}`}>
                    {getCellValue(row,col,section)}
                  </TableCell>
                )
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t bg-[var(--card)] text-[var(--card-foreground)]">
        <p className="text-sm">
          Page {page} of {totalPages}
        </p>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange?.(page - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange?.(page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
