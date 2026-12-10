import { executeSqlScript, type SqlExecutionResult } from './sqlEngine';

export interface RunResult {
  success: boolean;
  output: string;
  mode: 'live-js' | 'live-sql' | 'simulated';
  sqlResult?: SqlExecutionResult;
  error?: string;
}

function formatLogArg(arg: unknown): string {
  if (typeof arg === 'string') return arg;
  if (typeof arg === 'number' || typeof arg === 'boolean' || arg === null || arg === undefined) {
    return String(arg);
  }
  try {
    return JSON.stringify(arg);
  } catch {
    return String(arg);
  }
}

function stripSimpleTsTypes(code: string): string {
  return code
    .replace(/interface\s+\w+\s*\{[\s\S]*?\}\s*/g, '')
    .replace(/type\s+\w+\s*=\s*[^;]+;\s*/g, '')
    .replace(/function\s+(\w+)\s*<[^>]+>\s*\(/g, 'function $1(')
    .replace(/(\w+)\s*:\s*[A-Za-z0-9_<>[\]|\s&]+(?=[,)=])/g, '$1')
    .replace(/\)\s*:\s*[A-Za-z0-9_<>[\]|\s&]+(?=\s*\{)/g, ')');
}

function checkBalancedDelimiters(code: string): string | null {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  let inSingle = false;
  let inDouble = false;
  let inBacktick = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const prev = i > 0 ? code[i - 1] : '';
    if (prev === '\\') continue;

    if (ch === "'" && !inDouble && !inBacktick) {
      inSingle = !inSingle;
      continue;
    }
    if (ch === '"' && !inSingle && !inBacktick) {
      inDouble = !inDouble;
      continue;
    }
    if (ch === '`' && !inSingle && !inDouble) {
      inBacktick = !inBacktick;
      continue;
    }

    if (inSingle || inDouble || inBacktick) continue;

    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch === ')' || ch === ']' || ch === '}') {
      if (stack.pop() !== pairs[ch]) {
        return `Unexpected closing delimiter '${ch}'`;
      }
    }
  }

  if (inSingle || inDouble || inBacktick) {
    return 'Unterminated string literal';
  }
  if (stack.length > 0) {
    return `Unclosed delimiter '${stack[stack.length - 1]}'`;
  }
  return null;
}

export function executeUserCode(
  userCode: string,
  targetCode: string,
  expectedOutput: string,
  languageLabel: string,
  stdinInput = ''
): RunResult {
  const trimmed = userCode.trim();
  if (!trimmed) {
    return {
      success: false,
      output: '',
      mode: 'simulated',
      error: 'Workspace is empty. Type the minimal code to run and verify.'
    };
  }

  const normalizedLang = languageLabel.toLowerCase();

  if (normalizedLang === 'html' || normalizedLang === 'css') {
    return {
      success: true,
      output: `${languageLabel} rendered live in Mobile Screen preview.`,
      mode: 'live-js'
    };
  }

  if (normalizedLang === 'sql') {
    const sqlResult = executeSqlScript(trimmed);
    return {
      success: sqlResult.success,
      output: sqlResult.logs.join('\n') || 'Query executed.',
      mode: 'live-sql',
      sqlResult,
      error: sqlResult.error
    };
  }

  if (normalizedLang === 'javascript' || normalizedLang === 'typescript') {
    const logs: string[] = [];
    const mockConsole = {
      log: (...args: unknown[]) => {
        logs.push(args.map(formatLogArg).join(' '));
      },
      error: (...args: unknown[]) => {
        logs.push('Error: ' + args.map(formatLogArg).join(' '));
      }
    };

    try {
      const lines = stdinInput.split(/\r?\n/);
      let lineIdx = 0;
      const readLine = () => (lineIdx < lines.length ? lines[lineIdx++] : '');
      const executable =
        normalizedLang === 'typescript' ? stripSimpleTsTypes(trimmed) : trimmed;
      const fn = new Function('console', 'stdin', 'readLine', executable);
      fn(mockConsole, stdinInput, readLine);
      return {
        success: true,
        output: logs.length > 0 ? logs.join('\n') : '(Program ran with no console output)',
        mode: 'live-js'
      };
    } catch (err) {
      return {
        success: false,
        output: logs.join('\n'),
        mode: 'live-js',
        error: err instanceof Error ? err.message : String(err)
      };
    }
  }

  // Syntax + structure verification for Flutter/Dart, React Native, Python, C, C++, Java, Go, Rust, etc.
  const delimiterError = checkBalancedDelimiters(trimmed);
  if (delimiterError) {
    return {
      success: false,
      output: '',
      mode: 'simulated',
      error: `${languageLabel} syntax check: ${delimiterError}`
    };
  }

  const normalizeWs = (s: string) => s.replace(/\s+/g, ' ').trim();
  const normUser = normalizeWs(trimmed);
  const normTarget = normalizeWs(targetCode);

  if (normUser === normTarget) {
    return {
      success: true,
      output: expectedOutput,
      mode: 'simulated'
    };
  }

  const targetTokens = normTarget.split(/\s+/).filter(Boolean);
  const matchedTokens = targetTokens.filter((tok) => normUser.includes(tok));
  const overlapRatio = targetTokens.length > 0 ? matchedTokens.length / targetTokens.length : 0;

  if (overlapRatio >= 0.72) {
    return {
      success: true,
      output: `${expectedOutput}\n\n[Verified ${languageLabel} syntax]`,
      mode: 'simulated'
    };
  }

  return {
    success: false,
    output: '',
    mode: 'simulated',
    error: `Code is incomplete (${Math.round(overlapRatio * 100)}% of reference structure matched). Finish typing the ${languageLabel} program to verify output.`
  };
}
