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
    return <p className="text-center text-gray-500">No data available</p>;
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
    <div className="w-full overflow-x-auto rounded-lg border border-[var(--border)] shadow">
      <Table>
        <TableHeader>
          <TableRow className="bg-[var(--card)] text-[var(--card-foreground)]">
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
            {headings.map((col) => (
              <TableHead key={col} className="capitalize">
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
                className={`hover:bg-[var(--muted)] transition-colors ${
                  isChecked ? "bg-[var(--muted)]" : ""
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
                    <TableCell key={`${rowIndex}-actions`}>
                      <div className="inline-flex border rounded overflow-hidden">
                        {/* Edit Button */}
                        <CustomButton
                          icon={
                            <Edit className="h-4 w-4 text-[var(--primary)]" />
                          }
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit?.(row)}
                          className="border-r"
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
                    <TableCell key={`${rowIndex}-${col}`}>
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
      <div className="flex items-center justify-between px-4 py-3 border-t bg-[var(--card)] text-[var(--card-foreground)]">
        <p className="text-sm">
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
