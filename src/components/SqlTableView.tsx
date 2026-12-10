import React from 'react';
import { Database, Table2 } from 'lucide-react';
import type { SqlExecutionResult, SqlTable } from '../utils/sqlEngine';

interface SqlTableViewProps {
  result: SqlExecutionResult;
  compact?: boolean;
}

const TableCard: React.FC<{ table: SqlTable; titleBadge?: string; compact?: boolean }> = ({
  table,
  titleBadge,
  compact = false
}) => (
  <div className="overflow-hidden rounded-xl border border-sky-200 bg-white">
    <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50/70 px-3 py-2">
      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
        <Table2 className="h-3.5 w-3.5 text-sky-600" />
        <span>{table.name}</span>
      </div>
      <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-sky-700 border border-sky-200">
        {titleBadge || `${table.rows.length} row(s)`}
      </span>
    </div>

    <div className="overflow-x-auto">
      <table className={`w-full text-left border-collapse ${compact ? 'text-[11px]' : 'text-xs'}`}>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
            {table.columns.map((col) => (
              <th
                key={col.name}
                className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} font-bold whitespace-nowrap`}
              >
                <span>{col.name}</span>
                {!compact && col.type && table.name !== 'query_result' && (
                  <span className="ml-1.5 font-mono text-[10px] font-normal text-slate-400">
                    {col.type}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.length === 0 ? (
            <tr>
              <td
                colSpan={Math.max(1, table.columns.length)}
                className="px-3 py-3 text-center text-xs text-slate-400"
              >
                Table created (0 rows inserted yet)
              </td>
            </tr>
          ) : (
            table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-slate-100 last:border-b-0 hover:bg-sky-50/30"
              >
                {table.columns.map((col) => {
                  const val = row[col.name];
                  return (
                    <td
                      key={col.name}
                      className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} font-mono text-slate-800 whitespace-nowrap`}
                    >
                      {val === null || val === undefined ? (
                        <span className="text-slate-400 italic">NULL</span>
                      ) : (
                        String(val)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export const SqlTableView: React.FC<SqlTableViewProps> = ({ result, compact = false }) => {
  return (
    <div className="space-y-3">
      {result.error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 font-mono text-xs text-rose-700">
          {result.error}
        </div>
      )}

      {result.logs.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] text-slate-600 space-y-0.5">
          {result.logs.map((line, i) => (
            <div key={i}>&bull; {line}</div>
          ))}
        </div>
      )}

      {result.queryResult && (
        <TableCard
          table={result.queryResult}
          titleBadge={
            result.queryResult.name === 'query_result'
              ? `Result: ${result.queryResult.rows.length} row(s)`
              : `${result.queryResult.rows.length} row(s)`
          }
          compact={compact}
        />
      )}

      {result.tables.length > 0 &&
        result.tables
          .filter((t) => t.name !== result.queryResult?.name)
          .map((t) => (
            <div key={t.name} className="space-y-1">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <Database className="h-3 w-3" />
                Database Schema Table
              </div>
              <TableCard table={t} compact={compact} />
            </div>
          ))}
    </div>
  );
};
