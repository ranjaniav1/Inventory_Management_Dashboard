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
import { Checkbox } from "@/components/ui/checkbox"; // ✅ shadcn checkbox
import CustomButton from "./CustomButton";
import { Edit, Trash2 } from "lucide-react";
import { getCellValue } from "@/app/utils/FormateCellValue";

export default function CustomTable({
  data,
  onEdit,
  onDelete,
  headings = [],
  page = 1,
  totalPages = 1,
  onPageChange,
  section,
}) {
  const [selected, setSelected] = useState([]);

  if (!data || data.length === 0) {
    return <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-8 text-center text-[var(--muted-foreground)] shadow-md">
      No data available
    </div>;
  }

  // Toggle a single row
  const toggleRow = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Toggle all rows
  const toggleAll = () => {
    if (selected.length === data.length) {
      setSelected([]);
    } else {
      setSelected(data.map((row) => row._id || row.id || rowIndex));
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-[var(--muted)] text-[var(--card-foreground)] border-b border-[var(--card-border)]">
            {/* Checkbox Column */}
            <TableHead className="w-[50px]">
              <Checkbox
                checked={selected.length === data.length}
                indeterminate={
                  selected.length > 0 && selected.length < data.length
                }
                onCheckedChange={toggleAll}
              />
            </TableHead>

            {/* Other Headings */}
            {headings.map((col, index) => (
              <TableHead
                key={typeof col === "string" ? `${col}-${index}` : col.id || index}
                className="capitalize px-4 py-3 text-sm font-semibold tracking-wide"
              >
                {col}
              </TableHead>
            ))}

          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row, rowIndex) => {
            const id = row._id || row.id || rowIndex;
            const isChecked = selected.includes(id);

            return (
              <TableRow
                key={id}
                className={`border-b border-[var(--card-border)] transition-colors ${isChecked
                  ? "bg-[var(--card-selected)]"
                  : "hover:bg-[var(--card-hover)]"
                  }`}
              >
                {/* Row Checkbox */}
                <TableCell className="w-[50px]">
                  <Checkbox
                    checked={isChecked}
                    onCheckedChange={() => toggleRow(id)}
                  />
                </TableCell>

                {/* Data cells */}
                {headings.map((col) =>
                  col === "Actions" ? (
                    <TableCell key={`${rowIndex}-${col}-actions`}>
                      <div className="inline-flex border border-[var(--card-border)] rounded-md overflow-hidden">
                        {/* Edit Button */}
                        <CustomButton
                          icon={
                            <Edit className="h-4 w-4 text-[var(--primary)]" />
                          }
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit?.(row)}
                          className="border-r border-[var(--card-border)]"
                        />
                        {/* Delete Button */}
                        <CustomButton
                          icon={
                            <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                          }
                          variant="ghost"
                          size="icon"
                          onClick={() => onDelete?.(row)}
                        />
                      </div>
                    </TableCell>
                  ) : (
                    <TableCell key={`${rowIndex}-${col}`} className="px-4 py-3 text-sm">
                      {getCellValue(row, col, section)}
                    </TableCell>
                  )
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--card-border)] bg-[var(--card)] text-[var(--card-foreground)]">
        <p className="text-sm text-[var(--muted-foreground)]">
          Page {page} of {totalPages}
        </p>
        <div className="space-x-2">
          <CustomButton
            label="Previous"
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange?.(page - 1)}
          />
          <CustomButton
            label="Next"
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange?.(page + 1)}
          />
        </div>
      </div>
    </div>
  );
}
