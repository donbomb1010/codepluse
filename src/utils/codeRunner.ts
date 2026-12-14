import { executeSqlScript, type SqlExecutionResult } from './sqlEngine';

export type ExecutionMode = 'live-js' | 'live-sql' | 'live-web' | 'remote' | 'reference-check';

export interface RunResult {
  success: boolean;
  passedExpected?: boolean;
  diffSummary?: string;
  output: string;
  mode: ExecutionMode;
  runtimeLabel: string;
  sqlResult?: SqlExecutionResult;
  error?: string;
  errorLine?: number;
}

export interface TestCaseResult {
  index: number;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
}

const BROWSER_LIVE_LANGS = new Set(['javascript', 'typescript', 'sql', 'html', 'css']);

export function isLiveBrowserLanguage(languageLabel: string): boolean {
  return BROWSER_LIVE_LANGS.has(languageLabel.toLowerCase());
}

export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function canonicalizeJsonLike(line: string): string {
  const t = line.trim();
  if ((t.startsWith('[') && t.endsWith(']')) || (t.startsWith('{') && t.endsWith('}'))) {
    try {
      return JSON.stringify(JSON.parse(t));
    } catch {
      return t.replace(/,\s+/g, ',').replace(/:\s+/g, ':');
    }
  }
  return line.replace(/\[([^\]]+)\]/g, (_, inner: string) => `[${inner.replace(/,\s+/g, ',')}]`);
}

export function compareOutputWithExpected(
  actual: string,
  expected: string
): { passed: boolean; diffSummary?: string } {
  const normActual = normalizeOutput(actual);
  const normExpected = normalizeOutput(expected);
  if (normActual === normExpected) {
    return { passed: true };
  }
  const actualLines = normActual.split('\n');
  const expectedLines = normExpected.split('\n');
  if (
    actualLines.length === expectedLines.length &&
    actualLines.every((a, idx) => canonicalizeJsonLike(a) === canonicalizeJsonLike(expectedLines[idx]))
  ) {
    return { passed: true };
  }
  const maxLines = Math.max(actualLines.length, expectedLines.length);
  for (let i = 0; i < maxLines; i++) {
    const a = actualLines[i] ?? '<missing>';
    const e = expectedLines[i] ?? '<missing>';
    if (canonicalizeJsonLike(a) !== canonicalizeJsonLike(e)) {
      return {
        passed: false,
        diffSummary: `Line ${i + 1} mismatch — expected "${e}", got "${a}"`
      };
    }
  }
  return { passed: false, diffSummary: 'Output did not match expected output.' };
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

function skipBalancedType(src: string, start: number, stopChars: Set<string>): number {
  let i = start;
  let angle = 0;
  let paren = 0;
  let bracket = 0;
  let brace = 0;
  while (i < src.length) {
    const ch = src[i];
    if (angle === 0 && paren === 0 && bracket === 0 && brace === 0) {
      if (ch === '=' && src[i + 1] === '>') {
        if (stopChars.has('=>')) break;
        i += 2;
        continue;
      }
      if (stopChars.has(ch)) {
        if (ch === '>' && i > 0 && src[i - 1] === '=') {
          i++;
          continue;
        }
        break;
      }
    }
    if (ch === '<' && !(i > 0 && src[i - 1] === '=')) angle++;
    else if (ch === '>') {
      if (i > 0 && src[i - 1] === '=') {
        i++;
        continue;
      }
      if (angle > 0) angle--;
      else if (stopChars.has('>') && paren === 0 && bracket === 0 && brace === 0) break;
    } else if (ch === '(') paren++;
    else if (ch === ')') {
      if (paren > 0) paren--;
      else if (stopChars.has(')') && angle === 0 && bracket === 0 && brace === 0) break;
    } else if (ch === '[') bracket++;
    else if (ch === ']') {
      if (bracket > 0) bracket--;
      else if (stopChars.has(']') && angle === 0 && paren === 0 && brace === 0) break;
    } else if (ch === '{') brace++;
    else if (ch === '}') {
      if (brace > 0) brace--;
      else if (stopChars.has('}') && angle === 0 && paren === 0 && brace === 0) break;
    }
    i++;
  }
  return i;
}

function stripSimpleTsTypes(code: string): string {
  const literals: string[] = [];
  let s = code.replace(
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g,
    (m) => {
      const idx = literals.length;
      literals.push(m);
      return `__CP_LIT_${idx}__`;
    }
  );

  // Strip interface and top-level type alias declarations cleanly
  s = s.replace(/\binterface\s+\w+(?:\s*<[^>]*>)?\s*(?:extends\s+[^{]+)?\{[\s\S]*?\}/g, '');
  s = s.replace(/\btype\s+\w+(?:\s*<[^>]*>)?\s*=\s*[^;]+;/g, '');

  // Strip generic angle lists before '(' in declarations / calls using balanced `<...>`
  {
    const genPrefix = /(?:\bfunction\s+\w+|\bnew\s+[\w.]+|\b\w+)\s*<$/;
    let genOut = '';
    let gi = 0;
    while (gi < s.length) {
      if (s[gi] === '<' && genPrefix.test(genOut + '<')) {
        const end = skipBalancedType(s, gi + 1, new Set(['>']));
        if (end < s.length && s[end] === '>' && /^\s*\(/.test(s.slice(end + 1))) {
          gi = end + 1;
          continue;
        }
      }
      genOut += s[gi++];
    }
    s = genOut;
  }

  // Strip parameter-optional markers like `rate?:` -> `rate:` and destructuring/param modifiers
  s = s.replace(/\b(?:public|private|protected|readonly)\s+(?=\w+\s*[:?),=])/g, '');
  s = s.replace(/(#?\w+)\s*\?\s*:/g, '$1:');

  // Strip inline `as const` and `as <Type>` assertions cleanly up to boundary
  s = s.replace(/\s+as\s+(?=const\b|[\w{[(])/g, () => ' __CP_AS__ ');
  while (s.includes(' __CP_AS__ ')) {
    const idx = s.indexOf(' __CP_AS__ ');
    const start = idx + ' __CP_AS__ '.length;
    const end = skipBalancedType(s, start, new Set([')', ',', ';', '.', ']', '}', '\n', '=']));
    s = s.slice(0, idx) + s.slice(end);
  }

  // Strip variable / param / return / field `: Type` annotations cleanly using balanced scan
  const varStops = new Set([',', ')', '=', ';', '\n', '{']);
  const RESERVED_LABELS = /^(?:default|case|return|throw|else|yield|await)$/;
  let out = '';
  let i = 0;
  while (i < s.length) {
    if (s[i] === ')') {
      // Check for return type annotation `): RetType {` or `): () => RetType {` or `): RetType =>`
      const after = s.slice(i + 1);
      const retMatch = after.match(/^\s*:\s*/);
      if (retMatch) {
        let typeStart = i + 1 + retMatch[0].length;
        // If return type starts with a function signature `(...) =>`, skip that prefix cleanly first
        if (s[typeStart] === '(') {
          const pEnd = skipBalancedType(s, typeStart + 1, new Set([')']));
          if (pEnd < s.length && s[pEnd] === ')' && /^\s*=>/.test(s.slice(pEnd + 1))) {
            const arrowMatch = s.slice(pEnd + 1).match(/^\s*=>\s*/);
            if (arrowMatch) {
              typeStart = pEnd + 1 + arrowMatch[0].length;
            }
          }
        }
        const typeEnd = skipBalancedType(s, typeStart, new Set(['{', '=>']));
        const tail = s.slice(typeEnd).trimStart();
        if (tail.startsWith('{') || tail.startsWith('=>')) {
          out += ') ';
          i = typeEnd;
          continue;
        }
      }
    }
    if ((s[i] === ':' && i > 0) && (/[#$\w\]}]/.test(s[i - 1]) || /\s/.test(s[i - 1]))) {
      const prefix = out;
      const ternaryTest = prefix.lastIndexOf('?') > Math.max(prefix.lastIndexOf(';'), prefix.lastIndexOf('{'), prefix.lastIndexOf('('));
      const trimmedPrefix = prefix.trimEnd();
      const prevChar = trimmedPrefix[trimmedPrefix.length - 1] || '';
      const lastWordMatch = trimmedPrefix.match(/([#$\w]+)$/);
      const lastWord = lastWordMatch ? lastWordMatch[1] : '';
      const isReturnOrDecl =
        !RESERVED_LABELS.test(lastWord) &&
        (/(?:\b(?:let|const|var)\s+(?:[\w$]+|\[[^\]]+\]|\{[^}]+\}))$/.test(trimmedPrefix) ||
          /(?:^|[(,\n;]\s*)(?:#?[\w$]+|\{[^}]+\}|\[[^\]]+\])$/.test(trimmedPrefix) ||
          prevChar === ']');
      const looksLikeParamOrField =
        /^\s*(?:readonly\s+)?[A-Za-z_$({[]/.test(s.slice(i + 1)) &&
        !ternaryTest &&
        isReturnOrDecl;

      if (looksLikeParamOrField) {
        const typeEnd = skipBalancedType(s, i + 1, varStops);
        const stopChar = s[typeEnd];
        if (stopChar === ',' || stopChar === ')' || stopChar === '=' || stopChar === ';' || stopChar === '\n') {
          i = typeEnd;
          continue;
        }
      }
    }
    out += s[i++];
  }

  return out.replace(/__CP_LIT_(\d+)__/g, (_, idx) => literals[Number(idx)]);
}

function extractJsErrorLine(err: unknown): number | undefined {
  if (!(err instanceof Error) || !err.stack) return undefined;
  const match = err.stack.match(/<anonymous>:(\d+):\d+/);
  if (!match) return undefined;
  // Function wrapper adds 2 lines before user body in V8
  const raw = Number(match[1]);
  return raw > 2 ? raw - 2 : raw;
}

function skipCharEscapeCount(code: string, idx: number): number {
  let backslashes = 0;
  let j = idx - 1;
  while (j >= 0 && code[j] === '\\') {
    backslashes++;
    j--;
  }
  return backslashes;
}

function checkBalancedDelimiters(code: string, languageLabel = ''): { message: string; line?: number } | null {
  const lang = languageLabel.toLowerCase();
  const isRust = lang.includes('rust');
  const isMatlab = lang.includes('matlab');
  const isSwift = lang.includes('swift');
  const isLua = /\blua\b/.test(lang);
  const hasHashComments = /\b(?:python|bash|shell|ruby|perl|julia|r|r programming|dockerfile)\b/.test(lang);
  const hasSlashComments =
    !hasHashComments &&
    !isMatlab &&
    !isLua &&
    !/\b(?:assembly|sql|sqlite|mysql|postgresql|oracle|git|linux|redis|mongodb)\b/.test(lang);

  const stack: { ch: string; line: number; isSwiftInterp?: boolean }[] = [];
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  let inSingle = false;
  let inDouble = false;
  let inBacktick = false;
  let line = 1;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (ch === '\n') {
      line++;
      continue;
    }

    if (inSingle) {
      if (ch === "'" && skipCharEscapeCount(code, i) % 2 === 0) {
        inSingle = false;
      }
      continue;
    }

    if (inDouble) {
      if (isSwift && ch === '\\' && code[i + 1] === '(') {
        inDouble = false;
        stack.push({ ch: '(', line, isSwiftInterp: true });
        i++;
        continue;
      }
      if (ch === '"' && skipCharEscapeCount(code, i) % 2 === 0) {
        inDouble = false;
      }
      continue;
    }

    if (inBacktick) {
      if (ch === '`' && skipCharEscapeCount(code, i) % 2 === 0) {
        inBacktick = false;
      }
      continue;
    }

    // Comments outside string literals
    if (hasSlashComments && ch === '/' && code[i + 1] === '/') {
      const nl = code.indexOf('\n', i);
      if (nl === -1) break;
      i = nl - 1;
      continue;
    }
    if (hasSlashComments && ch === '/' && code[i + 1] === '*') {
      const endBlock = code.indexOf('*/', i + 2);
      if (endBlock === -1) {
        return { message: `Line ${line}: unterminated block comment`, line };
      }
      for (let k = i; k < endBlock + 2; k++) {
        if (code[k] === '\n') line++;
      }
      i = endBlock + 1;
      continue;
    }
    if (isLua && ch === '-' && code[i + 1] === '-') {
      const nl = code.indexOf('\n', i);
      if (nl === -1) break;
      i = nl - 1;
      continue;
    }
    if ((isMatlab && ch === '%') || (hasHashComments && ch === '#' && code[i - 1] !== '{')) {
      const nl = code.indexOf('\n', i);
      if (nl === -1) break;
      i = nl - 1;
      continue;
    }

    // Rust raw strings r"..." or r#"..."#
    if (isRust && ch === 'r') {
      const rawMatch = code.slice(i).match(/^r(#+)"/);
      if (rawMatch) {
        const endMarker = '"' + rawMatch[1];
        const startContent = i + rawMatch[0].length;
        const endIdx = code.indexOf(endMarker, startContent);
        if (endIdx === -1) {
          return { message: `Line ${line}: unterminated raw string literal`, line };
        }
        for (let k = i; k < endIdx + endMarker.length; k++) {
          if (code[k] === '\n') line++;
        }
        i = endIdx + endMarker.length - 1;
        continue;
      }
    }

    if (ch === "'") {
      if (isRust) {
        const rest = code.slice(i);
        const charLit = rest.match(/^'(?:\\(?:x[0-9a-fA-F]{2}|u\{[0-9a-fA-F]+\}|.)|[^'\\\n])'/);
        if (charLit) {
          i += charLit[0].length - 1;
        }
        // Otherwise Rust lifetime token like 'a, 'static, '_ — leave single-quote state unchanged
        continue;
      }
      if (isMatlab) {
        const prevCh = i > 0 ? code[i - 1] : '';
        if (/[A-Za-z0-9_.)\]}]/.test(prevCh)) {
          // MATLAB matrix conjugate/pure transpose operator (A', z.')
          continue;
        }
      }
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '`') {
      inBacktick = true;
      continue;
    }

    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push({ ch, line });
    } else if (ch === ')' || ch === ']' || ch === '}') {
      const top = stack.pop();
      if (!top || top.ch !== pairs[ch]) {
        return { message: `Line ${line}: unexpected closing delimiter '${ch}'`, line };
      }
      if (top.isSwiftInterp) {
        inDouble = true;
      }
    }
  }

  if (inSingle || inDouble || inBacktick) {
    return { message: `Line ${line}: unterminated string literal`, line };
  }
  if (stack.length > 0) {
    const last = stack[stack.length - 1];
    return { message: `Line ${last.line}: unclosed delimiter '${last.ch}'`, line: last.line };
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
      passedExpected: false,
      diffSummary: 'Workspace is empty.',
      output: '',
      mode: 'reference-check',
      runtimeLabel: languageLabel,
      error: 'Workspace is empty. Type or paste code to run.'
    };
  }

  const normalizedLang = languageLabel.toLowerCase();

  if (normalizedLang === 'html' || normalizedLang === 'css') {
    return {
      success: true,
      passedExpected: true,
      output: `${languageLabel} rendered live in Mobile Screen preview.`,
      mode: 'live-web',
      runtimeLabel: `Live ${languageLabel} Preview`
    };
  }

  if (normalizedLang === 'sql') {
    const sqlResult = executeSqlScript(trimmed);
    const actualText = sqlResult.logs.join('\n') || 'Query executed.';
    return {
      success: sqlResult.success,
      passedExpected: sqlResult.success,
      output: actualText,
      mode: 'live-sql',
      runtimeLabel: 'Live Browser SQL Engine',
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

      const output = logs.length > 0 ? logs.join('\n') : '(Program ran with no console output)';
      const cmp = compareOutputWithExpected(output, expectedOutput);

      return {
        success: true,
        passedExpected: cmp.passed,
        diffSummary: cmp.diffSummary,
        output,
        mode: 'live-js',
        runtimeLabel: `Live Browser ${languageLabel} Runner`
      };
    } catch (err) {
      const errLine = extractJsErrorLine(err);
      return {
        success: false,
        passedExpected: false,
        output: logs.join('\n'),
        mode: 'live-js',
        runtimeLabel: `Live Browser ${languageLabel} Runner`,
        error: err instanceof Error ? err.message : String(err),
        errorLine: errLine
      };
    }
  }

  // Non-JS/SQL languages: honest syntax check + reference comparison (no faking arbitrary execution!)
  const delimiterErr = checkBalancedDelimiters(trimmed, languageLabel);
  if (delimiterErr) {
    return {
      success: false,
      passedExpected: false,
      output: '',
      mode: 'reference-check',
      runtimeLabel: `${languageLabel} Syntax Check (No Browser Compiler)`,
      error: `${languageLabel} syntax issue: ${delimiterErr.message}`,
      errorLine: delimiterErr.line
    };
  }

  const normalizeWs = (s: string) => s.replace(/\s+/g, ' ').trim();
  const normUser = normalizeWs(trimmed);
  const normTarget = normalizeWs(targetCode);

  if (normUser === normTarget) {
    return {
      success: true,
      passedExpected: true,
      output: expectedOutput,
      mode: 'reference-check',
      runtimeLabel: `${languageLabel} Exact Reference Match`
    };
  }

  const targetTokens = normTarget.split(/\s+/).filter(Boolean);
  const matchedTokens = targetTokens.filter((tok) => normUser.includes(tok));
  const overlapRatio = targetTokens.length > 0 ? matchedTokens.length / targetTokens.length : 0;

  return {
    success: false,
    passedExpected: false,
    diffSummary: `Browser cannot compile ${languageLabel} directly (${Math.round(
      overlapRatio * 100
    )}% of reference structure matched). Match the reference code or configure CODE_RUNNER_URL for remote compilation.`,
    output: '',
    mode: 'reference-check',
    runtimeLabel: `${languageLabel} Syntax Check (No Browser Compiler)`,
    error: `${languageLabel} differs from the reference solution (${Math.round(
      overlapRatio * 100
    )}% match). Live server execution requires configuring CODE_RUNNER_URL.`
  };
}

export async function executeRemoteCode(
  languageLabel: string,
  code: string,
  stdin = '',
  expectedOutput = ''
): Promise<RunResult> {
  try {
    const res = await fetch('/api/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: languageLabel, code, stdin })
    });
    const data = (await res.json()) as {
      configured?: boolean;
      success?: boolean;
      output?: string;
      error?: string;
    };
    if (!res.ok || data.configured === false) {
      return {
        success: false,
        passedExpected: false,
        output: '',
        mode: 'remote',
        runtimeLabel: 'Remote Compiler API',
        error: data.error || 'Remote compiler API is not configured on the server.'
      };
    }

    const actual = data.output || '';
    const cmp = compareOutputWithExpected(actual, expectedOutput);
    return {
      success: Boolean(data.success),
      passedExpected: Boolean(data.success) && cmp.passed,
      diffSummary: cmp.diffSummary,
      output: actual,
      mode: 'remote',
      runtimeLabel: `Remote ${languageLabel} Compiler`,
      error: data.error
    };
  } catch (err) {
    return {
      success: false,
      passedExpected: false,
      output: '',
      mode: 'remote',
      runtimeLabel: 'Remote Compiler API',
      error: err instanceof Error ? err.message : 'Failed to reach /api/execute'
    };
  }
}

export function runExerciseTestCases(
  userCode: string,
  languageLabel: string,
  testCases: { input: string; expectedOutput: string }[],
  referenceSolutionCode?: string
): TestCaseResult[] {
  const isSql = languageLabel.toLowerCase() === 'sql';
  const live = isLiveBrowserLanguage(languageLabel) && languageLabel.toLowerCase() !== 'html' && languageLabel.toLowerCase() !== 'css';

  return testCases.map((tc, index) => {
    if (live || isSql) {
      const result = executeUserCode(
        userCode,
        referenceSolutionCode || userCode,
        tc.expectedOutput,
        languageLabel,
        tc.input
      );
      const actual = result.error ? `Error: ${result.error}` : result.output;
      const passed =
        result.success && normalizeOutput(actual) === normalizeOutput(tc.expectedOutput);
      return {
        index: index + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: actual || '(no output)',
        passed
      };
    }

    const normUser = userCode.replace(/\s+/g, ' ').trim();
    const normRef = (referenceSolutionCode || '').replace(/\s+/g, ' ').trim();
    if (!normUser) {
      return {
        index: index + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: 'Editor is empty. Implement the required logic first.',
        passed: false
      };
    }

    if (normRef && normUser === normRef) {
      return {
        index: index + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: tc.expectedOutput,
        passed: true
      };
    }

    return {
      index: index + 1,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: `No browser compiler for ${languageLabel} — code did not match verified reference solution (use Remote Run when CODE_RUNNER_URL is set).`,
      passed: false
    };
  });
}
