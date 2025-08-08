import React from 'react';

export type TableProps = React.TableHTMLAttributes<HTMLTableElement> & { className?: string };

export function Table({ className = '', children, ...rest }: TableProps) {
  return (
    <div className={`overflow-x-auto rounded-md border border-base-300 ${className}`}>
      <table {...rest} className="w-full border-collapse text-sm">
        {children}
      </table>
    </div>
  );
}

export const THead: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children, className = '', ...rest }) => (
  <thead {...rest} className={`bg-base-300/40 text-green-200 ${className}`}>{children}</thead>
);
export const TBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children, className = '', ...rest }) => (
  <tbody {...rest} className={className}>{children}</tbody>
);
export const TR: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ children, className = '', ...rest }) => (
  <tr {...rest} className={`border-b border-base-300/60 ${className}`}>{children}</tr>
);
export const TH: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({ children, className = '', ...rest }) => (
  <th {...rest} className={`px-3 py-2 text-left font-medium ${className}`}>{children}</th>
);
export const TD: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ children, className = '', ...rest }) => (
  <td {...rest} className={`px-3 py-2 ${className}`}>{children}</td>
);
