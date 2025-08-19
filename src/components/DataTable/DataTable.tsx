import React, { useState } from "react";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (rows: T[]) => void;
}

function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) {
  const [selected, setSelected] = useState<T[]>([]);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [asc, setAsc] = useState(true);

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    setSortKey(col.key);
    setAsc(sortKey === col.key ? !asc : true);
  };

  const sortedData = sortKey
    ? [...data].sort((a, b) =>
      asc
        ? (a as any)[sortKey] > (b as any)[sortKey]
          ? 1
          : -1
        : (a as any)[sortKey] < (b as any)[sortKey]
          ? 1
          : -1
    )
    : data;

  const toggleSelect = (row: T) => {
    const newSelection = selected.includes(row)
      ? selected.filter((r) => r !== row)
      : [...selected, row];
    setSelected(newSelection);
    onRowSelect?.(newSelection);
  };

  if (loading) return <p className="text-gray-500">Loading...</p>;
  if (data.length === 0) return <p className="text-gray-500">No Data Available</p>;

  return (
    <table className="min-w-full border rounded-xl overflow-hidden shadow-sm text-left">
      <thead className="bg-gray-100 text-gray-700">
        <tr className="text-sm">
          {selectable && <th className="px-3 py-3"></th>}
          {columns.map((col) => (
            <th
              key={col.key}
              onClick={() => handleSort(col)}
              className={`px-4 py-3 font-semibold border-b cursor-pointer hover:bg-gray-200 select-none`}
              title={col.sortable ? "Click to sort" : ""}
            >
              <div className="flex items-center gap-1">
                <span>{col.title}</span>
                {sortKey === col.key && (
                  <span className="text-xs">{asc ? "▲" : "▼"}</span>
                )}
              </div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row, idx) => (
          <tr
            key={(row as any).id}
            className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-blue-50 transition`}
          >
            {selectable && (
              <td className="px-3 py-3 text-center border-b">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded"
                  checked={selected.includes(row)}
                  onChange={() => toggleSelect(row)}
                />
              </td>
            )}
            {columns.map((col) => (
              <td key={col.key} className="px-4 py-3 border-b">
                {String(row[col.dataIndex])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;
