import { Button } from './Button';
import { Pencil, Trash, ChevronLeft, ChevronRight } from 'lucide-react';

type ColumnConfig = {
  label: string;
  key: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render?: (value: any) => any;
};

type TableProps = {
  headers: ColumnConfig[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  isLoading?: boolean;
  page?: number;
  hasNextPage?: boolean;
  onNextPage?: () => Promise<void> | void;
  onPrevPage?: () => Promise<void> | void;
  onRowClick?: (id: string) => Promise<void> | void;
  onDeleteRow?: (id: string) => Promise<void> | void;
  onEditRow?: (id: string) => Promise<void> | void;
};

function Table({
  headers,
  data,
  isLoading = false,
  page,
  hasNextPage = false,
  onNextPage,
  onPrevPage,
  onRowClick,
  onDeleteRow,
  onEditRow,
}: TableProps) {
  return (
    <div className="w-full">
      <div className="w-full border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              {headers.map((header, i) => (
                <th
                  key={header.key + i}
                  className="px-4 py-2 border-b border-gray-300 text-lg font-medium text-gray-700"
                >
                  {header.label}
                </th>
              ))}
              {(onEditRow || onDeleteRow) && (
                <th className="px-4 py-2 border-b w-72 text-center bg-emerald-100 border-gray-300 text-lg font-medium text-gray-700">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={headers.length + 1} className="text-center py-4 text-gray-500">
                  Chargement...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={headers.length + 1} className="text-center py-4 text-gray-500">
                  Aucune donnée disponible
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => onRowClick?.(row[0])}
                >
                  {headers.map((h, cellIndex) => {
                    const cell = row[h.key];
                    return (
                      <td
                        key={h.key + cellIndex}
                        className="px-4 py-2 border-b border-gray-200 text-sm text-gray-700"
                      >
                        {h.render ? h.render(cell) : (cell ?? '-')}
                      </td>
                    );
                  })}
                  {(onEditRow || onDeleteRow) && (
                    <td className="px-4 py-2 border-b border-gray-200 space-x-2">
                      {onEditRow && (
                        <Button
                          variant="secondary"
                          icon={<Pencil className="h-4 w-4" />}
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditRow(row.id);
                          }}
                        >
                          Edit
                        </Button>
                      )}

                      {onDeleteRow && (
                        <Button
                          variant="destructive"
                          icon={<Trash className="h-4 w-4" />}
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteRow(row.id);
                          }}
                        >
                          Delete
                        </Button>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {page && (
        <div className="flex gap-6 justify-end items-center mt-6">
          <Button
            variant="secondary"
            icon={<ChevronLeft className="h-4 w-4" />}
            onClick={onPrevPage}
            disabled={page <= 1}
          >
            Previous
          </Button>

          <span className="text-gray-600">Page {page}</span>

          <Button
            variant="secondary"
            icon={<ChevronRight className="h-4 w-4" />}
            iconPosition="right"
            onClick={onNextPage}
            disabled={!hasNextPage}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

export { Table, type TableProps, type ColumnConfig };
