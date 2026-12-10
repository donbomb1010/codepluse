export interface SqlColumn {
  name: string;
  type: string;
}

export interface SqlTable {
  name: string;
  columns: SqlColumn[];
  rows: Record<string, string | number | boolean | null>[];
}

export interface SqlExecutionResult {
  success: boolean;
  logs: string[];
  tables: SqlTable[];
  queryResult: SqlTable | null;
  error?: string;
}

function parseValue(raw: string): string | number | boolean | null {
  const t = raw.trim();
  if (/^null$/i.test(t)) return null;
  if (/^true$/i.test(t)) return true;
  if (/^false$/i.test(t)) return false;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  const num = Number(t);
  if (!Number.isNaN(num) && t !== '') return num;
  return t;
}

function splitTopLevel(input: string, delimiter = ','): string[] {
  const out: string[] = [];
  let curr = '';
  let depth = 0;
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      curr += ch;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      curr += ch;
      continue;
    }
    if (!inSingle && !inDouble) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === delimiter && depth === 0) {
        if (curr.trim()) out.push(curr.trim());
        curr = '';
        continue;
      }
    }
    curr += ch;
  }
  if (curr.trim()) out.push(curr.trim());
  return out;
}

function seedDefaultTables(): Record<string, SqlTable> {
  return {
    users: {
      name: 'users',
      columns: [
        { name: 'id', type: 'INT' },
        { name: 'name', type: 'TEXT' },
        { name: 'plan', type: 'TEXT' },
        { name: 'active', type: 'BOOLEAN' }
      ],
      rows: [
        { id: 1, name: 'Aarav', plan: 'Pro', active: true },
        { id: 2, name: 'Maya', plan: 'Team', active: true },
        { id: 3, name: 'Rohan', plan: 'Free', active: false },
        { id: 4, name: 'Priya', plan: 'Pro', active: true }
      ]
    },
    orders: {
      name: 'orders',
      columns: [
        { name: 'id', type: 'INT' },
        { name: 'user_id', type: 'INT' },
        { name: 'total', type: 'INT' },
        { name: 'status', type: 'TEXT' }
      ],
      rows: [
        { id: 101, user_id: 1, total: 950, status: 'paid' },
        { id: 102, user_id: 2, total: 980, status: 'paid' },
        { id: 103, user_id: 1, total: 500, status: 'paid' },
        { id: 104, user_id: 3, total: 210, status: 'pending' }
      ]
    }
  };
}

function evaluateWhere(
  row: Record<string, string | number | boolean | null>,
  whereClause: string
): boolean {
  const parts = whereClause.split(/\s+AND\s+/i);
  for (const part of parts) {
    const match = part.trim().match(/^([a-zA-Z0-9_.]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
    if (!match) continue;
    const colKey = match[1].includes('.') ? match[1].split('.')[1] : match[1];
    const op = match[2];
    const expected = parseValue(match[3]);
    const actual = row[colKey];

    if (op === '=') {
      if (actual !== expected) return false;
    } else if (op === '!=' || op === '<>') {
      if (actual === expected) return false;
    } else if (typeof actual === 'number' && typeof expected === 'number') {
      if (op === '>' && !(actual > expected)) return false;
      if (op === '>=' && !(actual >= expected)) return false;
      if (op === '<' && !(actual < expected)) return false;
      if (op === '<=' && !(actual <= expected)) return false;
    }
  }
  return true;
}

export function executeSqlScript(script: string): SqlExecutionResult {
  const statements = splitTopLevel(script, ';')
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith('--'));

  if (statements.length === 0) {
    return {
      success: false,
      logs: [],
      tables: Object.values(seedDefaultTables()),
      queryResult: null,
      error: 'Enter SQL statements to execute.'
    };
  }

  // Start fresh if the user creates tables explicitly, or include pre-seeded tables for SELECT/JOIN lessons
  const hasCreate = statements.some((s) => /^CREATE\s+TABLE/i.test(s));
  const db: Record<string, SqlTable> = hasCreate ? {} : seedDefaultTables();
  const logs: string[] = [];
  let lastQueryResult: SqlTable | null = null;

  try {
    for (const stmt of statements) {
      // 1. CREATE TABLE
      const createMatch = stmt.match(
        /^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([\s\S]+)\)$/i
      );
      if (createMatch) {
        const tableName = createMatch[1].toLowerCase();
        const colDefs = splitTopLevel(createMatch[2], ',');
        const columns: SqlColumn[] = colDefs.map((def) => {
          const tokens = def.trim().split(/\s+/);
          return {
            name: tokens[0],
            type: (tokens[1] || 'TEXT').toUpperCase()
          };
        });
        db[tableName] = { name: tableName, columns, rows: [] };
        logs.push(`CREATE TABLE ${tableName} (${columns.map((c) => c.name).join(', ')})`);
        lastQueryResult = db[tableName];
        continue;
      }

      // 2. INSERT INTO
      const insertMatch = stmt.match(
        /^INSERT\s+INTO\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(?:\(([^)]+)\))?\s*VALUES\s*([\s\S]+)$/i
      );
      if (insertMatch) {
        const tableName = insertMatch[1].toLowerCase();
        const table = db[tableName];
        if (!table) {
          throw new Error(`Table "${tableName}" does not exist. Run CREATE TABLE first.`);
        }
        const colNames = insertMatch[2]
          ? splitTopLevel(insertMatch[2], ',').map((c) => c.trim())
          : table.columns.map((c) => c.name);
        const valueTuples = splitTopLevel(insertMatch[3], ',');
        let inserted = 0;

        for (const tuple of valueTuples) {
          const inner = tuple.trim().replace(/^\(/, '').replace(/\)$/, '');
          const vals = splitTopLevel(inner, ',').map(parseValue);
          const row: Record<string, string | number | boolean | null> = {};
          table.columns.forEach((c) => {
            row[c.name] = null;
          });
          colNames.forEach((col, idx) => {
            row[col] = vals[idx] ?? null;
          });
          table.rows.push(row);
          inserted++;
        }
        logs.push(`INSERT INTO ${tableName}: ${inserted} row(s) added.`);
        lastQueryResult = table;
        continue;
      }

      // 3. UPDATE
      const updateMatch = stmt.match(
        /^UPDATE\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+SET\s+([\s\S]+?)(?:\s+WHERE\s+([\s\S]+))?$/i
      );
      if (updateMatch) {
        const tableName = updateMatch[1].toLowerCase();
        const table = db[tableName];
        if (!table) throw new Error(`Table "${tableName}" not found.`);
        const assignments = splitTopLevel(updateMatch[2], ',').map((a) => {
          const [k, v] = a.split('=');
          return { col: k.trim(), val: parseValue(v) };
        });
        let updated = 0;
        for (const row of table.rows) {
          if (!updateMatch[3] || evaluateWhere(row, updateMatch[3])) {
            assignments.forEach((a) => {
              row[a.col] = a.val;
            });
            updated++;
          }
        }
        logs.push(`UPDATE ${tableName}: ${updated} row(s) updated.`);
        lastQueryResult = table;
        continue;
      }

      // 4. DELETE FROM
      const deleteMatch = stmt.match(
        /^DELETE\s+FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+WHERE\s+([\s\S]+))?$/i
      );
      if (deleteMatch) {
        const tableName = deleteMatch[1].toLowerCase();
        const table = db[tableName];
        if (!table) throw new Error(`Table "${tableName}" not found.`);
        const before = table.rows.length;
        table.rows = deleteMatch[2]
          ? table.rows.filter((r) => !evaluateWhere(r, deleteMatch[2]))
          : [];
        logs.push(`DELETE FROM ${tableName}: ${before - table.rows.length} row(s) deleted.`);
        lastQueryResult = table;
        continue;
      }

      // 5. WITH CTE + SELECT or standard SELECT
      const selectBody = stmt.replace(/^WITH\s+[\s\S]+?\)\s*(?=SELECT)/i, '').trim();
      const selectMatch = selectBody.match(
        /^SELECT\s+([\s\S]+?)\s+FROM\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(?:AS\s+)?([a-zA-Z_][a-zA-Z0-9_]*))?(?:\s+(?:INNER\s+)?JOIN\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(?:AS\s+)?([a-zA-Z_][a-zA-Z0-9_]*))?\s+ON\s+([^\s]+)\s*=\s*([^\s]+))?(?:\s+WHERE\s+([\s\S]+?))?(?:\s+GROUP\s+BY\s+([\s\S]+?))?(?:\s+ORDER\s+BY\s+([\s\S]+?))?(?:\s+LIMIT\s+(\d+))?$/i
      );

      if (selectMatch) {
        const [, rawCols, fromName, _alias1, joinName, _alias2, joinLeft, joinRight, whereExpr, groupByExpr, orderByExpr, limitStr] = selectMatch;
        const baseTable = db[fromName.toLowerCase()];
        if (!baseTable) {
          throw new Error(`Table "${fromName}" does not exist.`);
        }

        let workingRows = baseTable.rows.map((r) => ({ ...r }));

        // Optional JOIN
        if (joinName) {
          const joinTable = db[joinName.toLowerCase()];
          if (!joinTable) throw new Error(`Joined table "${joinName}" does not exist.`);
          const leftCol = joinLeft.includes('.') ? joinLeft.split('.')[1] : joinLeft;
          const rightCol = joinRight.includes('.') ? joinRight.split('.')[1] : joinRight;
          const joined: Record<string, string | number | boolean | null>[] = [];

          for (const r1 of workingRows) {
            for (const r2 of joinTable.rows) {
              if (r1[leftCol] === r2[rightCol] || r1[rightCol] === r2[leftCol]) {
                joined.push({ ...r2, ...r1 });
              }
            }
          }
          workingRows = joined;
        }

        if (whereExpr) {
          workingRows = workingRows.filter((r) => evaluateWhere(r, whereExpr));
        }

        // Handle GROUP BY with SUM / COUNT / AVG
        const requestedCols = splitTopLevel(rawCols, ',');
        let resultColumns: SqlColumn[] = [];

        if (groupByExpr) {
          const groupKey = groupByExpr.includes('.')
            ? groupByExpr.split('.')[1].trim()
            : groupByExpr.trim();
          const groups = new Map<string, Record<string, string | number | boolean | null>[]>();
          for (const r of workingRows) {
            const k = String(r[groupKey] ?? 'NULL');
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k)!.push(r);
          }

          const groupedRows: Record<string, string | number | boolean | null>[] = [];
          for (const [k, grp] of groups.entries()) {
            const outRow: Record<string, string | number | boolean | null> = {};
            for (const colExpr of requestedCols) {
              const aliasMatch = colExpr.match(/([\s\S]+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
              const expr = aliasMatch ? aliasMatch[1].trim() : colExpr.trim();
              const label = aliasMatch ? aliasMatch[2].trim() : expr;

              const aggMatch = expr.match(/^(COUNT|SUM|AVG)\(([^)]+)\)$/i);
              if (aggMatch) {
                const fn = aggMatch[1].toUpperCase();
                const targetField = aggMatch[2].includes('.')
                  ? aggMatch[2].split('.')[1].trim()
                  : aggMatch[2].trim();
                if (fn === 'COUNT') {
                  outRow[label] = grp.length;
                } else {
                  const sum = grp.reduce((acc, item) => acc + Number(item[targetField] || 0), 0);
                  outRow[label] = fn === 'SUM' ? sum : Math.round((sum / grp.length) * 100) / 100;
                }
              } else {
                const plain = expr.includes('.') ? expr.split('.')[1] : expr;
                outRow[label] = grp[0][plain] ?? k;
              }
            }
            groupedRows.push(outRow);
          }
          workingRows = groupedRows;
        } else if (rawCols.trim() !== '*') {
          workingRows = workingRows.map((row) => {
            const projected: Record<string, string | number | boolean | null> = {};
            for (const colExpr of requestedCols) {
              const aliasMatch = colExpr.match(/([\s\S]+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
              const expr = aliasMatch ? aliasMatch[1].trim() : colExpr.trim();
              const label = aliasMatch ? aliasMatch[2].trim() : expr.includes('.') ? expr.split('.')[1] : expr;
              const field = expr.includes('.') ? expr.split('.')[1] : expr;
              projected[label] = row[field] ?? null;
            }
            return projected;
          });
        }

        // ORDER BY
        if (orderByExpr) {
          const [rawField, dir] = orderByExpr.trim().split(/\s+/);
          const field = rawField.includes('.') ? rawField.split('.')[1] : rawField;
          const desc = /^DESC$/i.test(dir || '');
          workingRows.sort((a, b) => {
            const av = a[field];
            const bv = b[field];
            if (typeof av === 'number' && typeof bv === 'number') {
              return desc ? bv - av : av - bv;
            }
            return desc
              ? String(bv ?? '').localeCompare(String(av ?? ''))
              : String(av ?? '').localeCompare(String(bv ?? ''));
          });
        }

        // LIMIT
        if (limitStr) {
          workingRows = workingRows.slice(0, Number(limitStr));
        }

        if (workingRows.length > 0) {
          resultColumns = Object.keys(workingRows[0]).map((name) => ({ name, type: 'TEXT' }));
        } else if (rawCols.trim() === '*') {
          resultColumns = baseTable.columns;
        } else {
          resultColumns = requestedCols.map((c) => {
            const aliasMatch = c.match(/\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
            const name = aliasMatch ? aliasMatch[1] : c.includes('.') ? c.split('.')[1] : c;
            return { name: name.trim(), type: 'TEXT' };
          });
        }

        lastQueryResult = {
          name: 'query_result',
          columns: resultColumns,
          rows: workingRows
        };
        logs.push(`SELECT returned ${workingRows.length} row(s).`);
        continue;
      }

      throw new Error(`Unsupported or incomplete SQL syntax near: "${stmt.slice(0, 48)}"`);
    }

    return {
      success: true,
      logs,
      tables: Object.values(db),
      queryResult: lastQueryResult
    };
  } catch (err) {
    return {
      success: false,
      logs,
      tables: Object.values(db),
      queryResult: lastQueryResult,
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
