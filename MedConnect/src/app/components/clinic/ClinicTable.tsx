import { ReactNode } from 'react';

interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  width?: string;
}

interface ClinicTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
}

export function ClinicTable<T extends Record<string, any>>({
  columns,
  data,
  onRowClick,
}: ClinicTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto bg-white rounded-xl border border-gray-100">
      <table className="w-full">
        <thead>
          <tr style={{ backgroundColor: '#F7F7F7' }}>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-xs font-semibold tracking-wider"
                style={{ 
                  color: '#4E4D4D',
                  width: column.width 
                }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`transition-colors ${
                onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''
              }`}
              onClick={() => onRowClick?.(row)}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="px-6 py-4 text-sm"
                  style={{ color: '#4E4D4D' }}
                >
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Nenhum registro encontrado
          </p>
        </div>
      )}
    </div>
  );
}
