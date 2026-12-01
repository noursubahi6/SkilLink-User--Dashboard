import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Search, ArrowUpDown } from "lucide-react";

export default function TransactionsTable({ transactions = [] }) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);

  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "رقم الحركة",
        cell: (info) => (
          <span className="font-sans font-bold text-text-primary">
            {info.getValue()}
          </span>
        ),
      },
      {
        accessorKey: "title",
        header: "تفاصيل العملية",
        cell: (info) => (
          <span className="font-sans text-text-primary">{info.getValue()}</span>
        ),
      },
      {
        accessorKey: "date",
        header: "التاريخ",
        cell: (info) => (
          <span className="font-sans text-text-secondary">
            {info.getValue()}
          </span>
        ),
      },
      {
        accessorKey: "hours",
        header: "الساعات",
        cell: (info) => {
          const val = info.getValue();
          const isPositive = String(val).startsWith("+");
          return (
            <span
              className={`font-sans font-extrabold ${
                isPositive ? "text-success" : "text-accent-orange"
              }`}
            >
              {val} ساعة
            </span>
          );
        },
      },
      {
        accessorKey: "status",
        header: "الحالة",
        cell: (info) => {
          const status = info.getValue();
          const isEscrow = status === "ESCROW";
          return (
            <span
              className={`inline-flex px-2.5 py-0.5 rounded-full font-sans text-xs font-bold ${
                isEscrow
                  ? "bg-golden-yellow/25 text-text-primary"
                  : "bg-success/15 text-success"
              }`}
            >
              {isEscrow ? "محجوز في الضمان" : "مكتملة"}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: transactions,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading text-lg font-bold text-text-primary m-0">
          سجل حركات بنك الساعات
        </h3>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="بحث في الحركات..."
            className="w-full h-10 pr-9 pl-3 rounded-xl bg-surface border border-border-subtle font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-border-subtle text-text-secondary font-sans text-xs"
              >
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="py-3 px-3 font-bold cursor-pointer select-none"
                  >
                    <div className="inline-flex items-center gap-1">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      <ArrowUpDown className="w-3 h-3 opacity-60" />
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-border-subtle/60 hover:bg-surface/60 transition-colors text-xs sm:text-sm"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="py-3.5 px-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}