import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Code2,
  Eye,
  EyeOff,
  Ghost,
  Keyboard,
  HelpCircle,
  RotateCcw,
  Wand2
} from 'lucide-react';

export type EditorMode = 'ghost' | 'free';

interface GhostCodeEditorProps {
  targetCode: string;
  value: string;
  onChange: (next: string) => void;
  mode: EditorMode;
  onModeChange: (mode: EditorMode) => void;
  onGhostComplete: (wpm: number, accuracy: number) => void;
  onRunShortcut?: () => void;
  errorLine?: number;
  languageLabel?: string;
  disabled?: boolean;
}

const KEYWORDS_RE =
  /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|class|struct|interface|type|extends|implements|import|export|from|default|async|await|try|catch|throw|finally|new|public|private|static|void|int|double|float|char|bool|boolean|string|def|elif|in|not|and|or|None|True|False|SELECT|FROM|WHERE|CREATE|TABLE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|JOIN|ON|GROUP|BY|ORDER|LIMIT|AS|fn|mut|match|pub|use|package|func|final|Widget|StatelessWidget|StatefulWidget|State|override)\b/;

function highlightSyntaxLine(line: string, lineKey: number): React.ReactNode {
  const tokenRegex =
    /(\/\/.*$|#.*$|--.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/gm;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = 'text-slate-900 dark:text-slate-100';
    if (token.startsWith('//') || token.startsWith('#') || token.startsWith('--')) {
      cls = 'text-slate-400 italic dark:text-slate-500';
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      cls = 'text-emerald-700 dark:text-emerald-400';
    } else if (/^\d/.test(token)) {
      cls = 'text-amber-700 dark:text-amber-400';
    } else if (KEYWORDS_RE.test(token)) {
      cls = 'font-semibold text-sky-700 dark:text-sky-400';
    }
    parts.push(
      <span key={`${lineKey}-${match.index}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts.length > 0 ? parts : ' ';
}

export const GhostCodeEditor: React.FC<GhostCodeEditorProps> = ({
  targetCode,
  value,
  onChange,
  mode,
  onModeChange,
  onGhostComplete,
  onRunShortcut,
  errorLine,
  languageLabel = 'Code',
  disabled = false
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const overlayRef = useRef<HTMLPreElement>(null);
  const lineNumRef = useRef<HTMLDivElement>(null);

  const [autoIndent, setAutoIndent] = useState(true);
  const [peekReference, setPeekReference] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [pasteNotice, setPasteNotice] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [lastTypedTime, setLastTypedTime] = useState<number | null>(null);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [mistakeKeystrokes, setMistakeKeystrokes] = useState(0);
  const completedRef = useRef(false);

  const resetTypingStats = () => {
    setStartTime(null);
    setLastTypedTime(null);
    setTotalKeystrokes(0);
    setMistakeKeystrokes(0);
    completedRef.current = false;
  };

  const stats = useMemo(() => {
    let matchedChars = 0;
    const minLen = Math.min(value.length, targetCode.length);
    for (let i = 0; i < minLen; i++) {
      if (value[i] === targetCode[i]) matchedChars++;
    }

    const completionPct =
      targetCode.length > 0 ? Math.round((matchedChars / targetCode.length) * 100) : 0;

    const accuracy =
      totalKeystrokes > 0
        ? Math.max(0, Math.round(((totalKeystrokes - mistakeKeystrokes) / totalKeystrokes) * 100))
        : value.length > 0
        ? Math.round((matchedChars / Math.max(1, value.length)) * 100)
        : 100;

    let wpm = 0;
    if (startTime && lastTypedTime && value.length > 4) {
      const minutes = Math.max((lastTypedTime - startTime) / 60000, 0.05);
      wpm = Math.round(value.length / 5 / minutes);
    }

    return { matchedChars, completionPct, accuracy, wpm };
  }, [value, targetCode, totalKeystrokes, mistakeKeystrokes, startTime, lastTypedTime]);

  useEffect(() => {
    if (
      mode === 'ghost' &&
      !disabled &&
      !completedRef.current &&
      targetCode.length > 0 &&
      value === targetCode
    ) {
      completedRef.current = true;
      onGhostComplete(stats.wpm || 35, stats.accuracy);
    }
  }, [value, targetCode, mode, disabled, onGhostComplete, stats.wpm, stats.accuracy]);

  const handleScroll = () => {
    if (!textareaRef.current) return;
    const { scrollTop, scrollLeft } = textareaRef.current;
    if (overlayRef.current) {
      overlayRef.current.scrollTop = scrollTop;
      overlayRef.current.scrollLeft = scrollLeft;
    }
    if (lineNumRef.current) {
      lineNumRef.current.scrollTop = scrollTop;
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    if (mode === 'ghost') {
      e.preventDefault();
      setPasteNotice(true);
      setTimeout(() => setPasteNotice(false), 3200);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = e.target.value;
    if (next.length === 0) {
      resetTypingStats();
      onChange(next);
      return;
    }
    const now = Date.now();
    if (!startTime) {
      setStartTime(now);
    }
    setLastTypedTime(now);
    if (next.length > value.length) {
      const addedIdx = next.length - 1;
      setTotalKeystrokes((k) => k + 1);
      if (mode === 'ghost' && addedIdx < targetCode.length && next[addedIdx] !== targetCode[addedIdx]) {
        setMistakeKeystrokes((m) => m + 1);
      }
    }
    onChange(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && onRunShortcut) {
      e.preventDefault();
      onRunShortcut();
      return;
    }

    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if (e.key === 'Tab') {
      e.preventDefault();
      const indent = '  ';
      const next = value.slice(0, start) + indent + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + indent.length;
      });
      return;
    }

    if (
      e.key === 'Enter' &&
      mode === 'ghost' &&
      autoIndent &&
      start === end &&
      start === value.length
    ) {
      if (targetCode[start] === '\n') {
        e.preventDefault();
        let insert = '\n';
        let idx = start + 1;
        while (idx < targetCode.length && targetCode[idx] === ' ') {
          insert += ' ';
          idx++;
        }
        const now = Date.now();
        if (!startTime) setStartTime(now);
        setLastTypedTime(now);
        onChange(value + insert);
        requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + insert.length;
        });
      }
    }
  };

  const fillNextLine = () => {
    if (value.length >= targetCode.length) return;
    const nextNewline = targetCode.indexOf('\n', value.length);
    const sliceEnd = nextNewline === -1 ? targetCode.length : nextNewline + 1;
    let endWithIndent = sliceEnd;
    if (autoIndent) {
      while (endWithIndent < targetCode.length && targetCode[endWithIndent] === ' ') {
        endWithIndent++;
      }
    }
    const now = Date.now();
    if (!startTime) setStartTime(now);
    setLastTypedTime(now);
    onChange(targetCode.slice(0, endWithIndent));
    textareaRef.current?.focus();
  };

  const lineCount = useMemo(() => {
    const targetLines = targetCode.split('\n').length;
    const userLines = value.split('\n').length;
    return Math.max(targetLines, userLines, 8);
  }, [targetCode, value]);

  const renderedGhostOverlay = useMemo(() => {
    const nodes: React.ReactNode[] = [];
    const maxLen = Math.max(value.length, targetCode.length);

    let runKind: 'matched' | 'error' | 'ghost' | null = null;
    let runText = '';
    let runStart = 0;

    const flush = () => {
      if (!runKind || !runText) return;
      if (runKind === 'matched') {
        nodes.push(
          <span key={`m-${runStart}`} className="text-slate-900 dark:text-slate-100">
            {runText}
          </span>
        );
      } else if (runKind === 'error') {
        nodes.push(
          <span
            key={`e-${runStart}`}
            className="rounded-[2px] bg-rose-200/90 text-rose-800 dark:bg-rose-900/70 dark:text-rose-200"
          >
            {runText}
          </span>
        );
      } else {
        nodes.push(
          <span key={`g-${runStart}`} className="text-sky-900/30 dark:text-sky-200/30">
            {runText}
          </span>
        );
      }
      runKind = null;
      runText = '';
    };

    for (let i = 0; i < maxLen; i++) {
      const typed = i < value.length ? value[i] : null;
      const target = i < targetCode.length ? targetCode[i] : null;

      if (typed !== null) {
        if (target !== null && typed === target) {
          if (runKind !== 'matched') {
            flush();
            runKind = 'matched';
            runStart = i;
          }
          runText += typed;
        } else {
          if (runKind !== 'error') {
            flush();
            runKind = 'error';
            runStart = i;
          }
          runText += typed === '\n' ? '↵\n' : typed;
        }
      } else if (target !== null) {
        if (i === value.length) {
          flush();
          nodes.push(
            <span
              key={`c-${i}`}
              className="border-b-2 border-sky-500 bg-sky-100/90 text-sky-900/50 dark:bg-sky-900/60 dark:text-sky-200/60"
            >
              {target === '\n' ? '↵\n' : target}
            </span>
          );
        } else {
          if (runKind !== 'ghost') {
            flush();
            runKind = 'ghost';
            runStart = i;
          }
          runText += target;
        }
      }
    }
    flush();
    return nodes;
  }, [value, targetCode]);

  const renderedSyntaxOverlay = useMemo(() => {
    const lines = value.split('\n');
    return lines.map((ln, idx) => {
      const isErr = errorLine === idx + 1;
      return (
        <div
          key={idx}
          className={isErr ? 'bg-rose-100/80 dark:bg-rose-950/60 rounded-sm' : undefined}
        >
          {highlightSyntaxLine(ln, idx)}
        </div>
      );
    });
  }, [value, errorLine]);

  return (
    <div className="flex w-full min-w-0 max-w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-1.5 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => onModeChange('ghost')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'ghost'
                ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-700 dark:text-sky-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Ghost className="h-3.5 w-3.5" />
            Ghost-Code Typing
          </button>
          <button
            type="button"
            onClick={() => onModeChange('free')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'free'
                ? 'bg-white text-sky-700 shadow-2xs dark:bg-slate-700 dark:text-sky-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" />
            Free-Code Mode
          </button>
        </div>

        {/* Metrics & Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {mode === 'ghost' && (
            <>
              <div className="flex items-center gap-2.5 rounded-lg border border-sky-100 bg-white px-2.5 py-1 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800">
                <span className="text-sky-700 dark:text-sky-300">{stats.completionPct}%</span>
                <span className="h-3 w-px bg-slate-200 dark:bg-slate-700" />
                <span className="text-slate-600 dark:text-slate-300">{stats.accuracy}% acc</span>
                <span className="h-3 w-px bg-slate-200 dark:bg-slate-700" />
                <span className="text-slate-600 dark:text-slate-300">{stats.wpm} WPM</span>
              </div>

              <button
                type="button"
                onClick={() => setAutoIndent((v) => !v)}
                aria-label="Toggle auto-indent on Enter"
                className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  autoIndent
                    ? 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Auto-Indent {autoIndent ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={fillNextLine}
                aria-label="Fill next line hint"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <Wand2 className="h-3 w-3" />
                Hint Line
              </button>
            </>
          )}

          {mode === 'free' && (
            <button
              type="button"
              onClick={() => setPeekReference((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 transition hover:bg-sky-100 cursor-pointer dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
            >
              {peekReference ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {peekReference ? 'Hide Reference' : 'Peek Reference'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowShortcuts((s) => !s)}
            aria-label="Keyboard shortcuts help"
            title="Keyboard shortcuts"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              resetTypingStats();
              onChange('');
              textareaRef.current?.focus();
            }}
            aria-label="Clear code workspace"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            Clear
          </button>
        </div>
      </div>

      {pasteNotice && (
        <div
          role="status"
          className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/50 dark:text-amber-300"
        >
          Typing practice — paste is disabled here. Switch to Free-Code Mode if you want to paste.
        </div>
      )}

      {showShortcuts && (
        <div className="flex flex-wrap gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <span>
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-800">
              Tab
            </kbd>{' '}
            Insert 2 spaces
          </span>
          <span>
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-800">
              Enter
            </kbd>{' '}
            Auto-indent (Ghost mode)
          </span>
          <span>
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-800">
              Ctrl/Cmd + Enter
            </kbd>{' '}
            Run Code
          </span>
        </div>
      )}

      {/* Ghost Mode Progress Strip */}
      {mode === 'ghost' && (
        <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-150"
            style={{ width: `${stats.completionPct}%` }}
          />
        </div>
      )}

      {/* Optional Reference Peek Drawer in Free Mode */}
      {mode === 'free' && peekReference && (
        <div className="border-b border-sky-100 bg-sky-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            <Code2 className="h-3.5 w-3.5" />
            Reference Code ({languageLabel})
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {targetCode}
          </pre>
        </div>
      )}

      {/* Editor Surface */}
      <div className="relative flex min-h-[280px] max-h-[400px] min-w-0 w-full overflow-hidden bg-white dark:bg-slate-900">
        {/* Line Numbers Gutter */}
        <div
          ref={lineNumRef}
          aria-hidden="true"
          className="code-editor-layer select-none overflow-hidden border-r border-slate-100 bg-slate-50/70 px-3 py-4 text-right text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-500"
        >
          {Array.from({ length: lineCount }, (_, i) => {
            const lineNum = i + 1;
            const isErr = errorLine === lineNum;
            return (
              <div
                key={lineNum}
                className={isErr ? 'font-bold text-rose-600 dark:text-rose-400' : undefined}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        {/* Layered Ghost/Syntax Overlay + Transparent Input Container */}
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <pre
            ref={overlayRef}
            aria-hidden="true"
            className="code-editor-layer pointer-events-none absolute inset-0 overflow-auto p-4"
          >
            {mode === 'ghost' ? renderedGhostOverlay : renderedSyntaxOverlay}
          </pre>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onPaste={handlePaste}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            disabled={disabled}
            aria-label={`${languageLabel} code editor`}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            placeholder={
              mode === 'ghost'
                ? ''
                : `Write or edit ${languageLabel} code here...`
            }
            className="code-editor-layer relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 text-transparent caret-sky-600 outline-none selection:bg-sky-200/40 placeholder:text-slate-400 dark:caret-sky-400"
          />
        </div>
      </div>

      {/* Bottom Helper Hint */}
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <span>
          {mode === 'ghost'
            ? 'Typing practice — paste is disabled. Type over the faint code to build muscle memory.'
            : 'Free-Code Mode — edit freely, paste allowed, press Ctrl/Cmd+Enter to Run.'}
        </span>
        <span className="hidden sm:inline font-mono text-slate-500 dark:text-slate-400">
          {value.length}/{targetCode.length} chars
        </span>
      </div>
    </div>
  );
};
