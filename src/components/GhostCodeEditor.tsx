import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Eye, EyeOff, Ghost, Keyboard, RotateCcw, Wand2 } from 'lucide-react';

export type EditorMode = 'ghost' | 'free';

interface GhostCodeEditorProps {
  targetCode: string;
  value: string;
  onChange: (next: string) => void;
  mode: EditorMode;
  onModeChange: (mode: EditorMode) => void;
  onGhostComplete: (wpm: number, accuracy: number) => void;
  disabled?: boolean;
}

export const GhostCodeEditor: React.FC<GhostCodeEditorProps> = ({
  targetCode,
  value,
  onChange,
  mode,
  onModeChange,
  onGhostComplete,
  disabled = false
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const overlayRef = useRef<HTMLPreElement>(null);
  const lineNumRef = useRef<HTMLDivElement>(null);

  const [autoIndent, setAutoIndent] = useState(true);
  const [peekReference, setPeekReference] = useState(false);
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

  // Compute live accuracy, completion %, and WPM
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

  // Trigger ghost completion when exact match is reached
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

    if (e.key === 'Enter' && mode === 'ghost' && autoIndent && start === end && start === value.length) {
      // Check if targetCode expects a newline right here (or close by)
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
    // Also grab leading spaces of the following line if autoIndent is on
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

  // Coalesce contiguous runs of identical state into minimal DOM nodes for 60fps typing
  const renderedOverlay = useMemo(() => {
    const nodes: React.ReactNode[] = [];
    const maxLen = Math.max(value.length, targetCode.length);

    let runKind: 'matched' | 'error' | 'ghost' | null = null;
    let runText = '';
    let runStart = 0;

    const flush = () => {
      if (!runKind || !runText) return;
      if (runKind === 'matched') {
        nodes.push(
          <span key={`m-${runStart}`} className="text-slate-900">
            {runText}
          </span>
        );
      } else if (runKind === 'error') {
        nodes.push(
          <span key={`e-${runStart}`} className="rounded-[2px] bg-rose-200/90 text-rose-800">
            {runText}
          </span>
        );
      } else {
        nodes.push(
          <span key={`g-${runStart}`} className="text-sky-900/25">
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
              className="border-b-2 border-sky-500 bg-sky-100/90 text-sky-900/45"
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

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => onModeChange('ghost')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'ghost'
                ? 'bg-white text-sky-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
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
                ? 'bg-white text-sky-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" />
            Free-Code Recall
          </button>
        </div>

        {/* Metrics & Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {mode === 'ghost' && (
            <>
              <div className="flex items-center gap-2.5 rounded-lg border border-sky-100 bg-white px-2.5 py-1 text-[11px] font-semibold">
                <span className="text-sky-700">{stats.completionPct}%</span>
                <span className="h-3 w-px bg-slate-200" />
                <span className="text-slate-600">{stats.accuracy}% acc</span>
                <span className="h-3 w-px bg-slate-200" />
                <span className="text-slate-600">{stats.wpm} WPM</span>
              </div>

              <button
                type="button"
                onClick={() => setAutoIndent((v) => !v)}
                title="Automatically insert next line indentation on Enter"
                className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  autoIndent
                    ? 'border-sky-200 bg-sky-50 text-sky-700'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                Auto-Indent {autoIndent ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={fillNextLine}
                title="Fill next line hint"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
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
              className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 transition hover:bg-sky-100 cursor-pointer"
            >
              {peekReference ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {peekReference ? 'Hide Reference' : 'Peek Minimal Code'}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              resetTypingStats();
              onChange('');
              textareaRef.current?.focus();
            }}
            title="Clear workspace"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Clear
          </button>
        </div>
      </div>

      {/* Ghost Mode Progress Strip */}
      {mode === 'ghost' && (
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-150"
            style={{ width: `${stats.completionPct}%` }}
          />
        </div>
      )}

      {/* Optional Reference Peek Drawer in Free Mode */}
      {mode === 'free' && peekReference && (
        <div className="border-b border-sky-100 bg-sky-50/70 px-4 py-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-700">
            <Code2 className="h-3.5 w-3.5" />
            Minimal Reference Code
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-700">
            {targetCode}
          </pre>
        </div>
      )}

      {/* Editor Surface */}
      <div className="relative flex min-h-[270px] max-h-[380px] bg-white">
        {/* Line Numbers Gutter */}
        <div
          ref={lineNumRef}
          aria-hidden="true"
          className="code-editor-layer select-none overflow-hidden border-r border-slate-100 bg-slate-50/70 px-3 py-4 text-right text-slate-400"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i + 1}>{i + 1}</div>
          ))}
        </div>

        {/* Layered Ghost + Input Container */}
        <div className="relative flex-1 overflow-hidden">
          {mode === 'ghost' && (
            <pre
              ref={overlayRef}
              aria-hidden="true"
              className="code-editor-layer pointer-events-none absolute inset-0 overflow-auto p-4"
            >
              {renderedOverlay}
            </pre>
          )}

          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            disabled={disabled}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            placeholder={
              mode === 'ghost'
                ? ''
                : 'Write the minimal code from memory here...'
            }
            className={`code-editor-layer relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 outline-none ${
              mode === 'ghost'
                ? 'text-transparent caret-sky-600 selection:bg-sky-200/40'
                : 'text-slate-900 caret-sky-600 placeholder:text-slate-400'
            }`}
          />
        </div>
      </div>

      {/* Bottom Helper Hint */}
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-500">
        <span>
          {mode === 'ghost'
            ? 'Type directly over the faint minimal code in the background to build muscle memory.'
            : 'Write from memory and click "Verify & Count Rep" below to test your code.'}
        </span>
        <span className="hidden sm:inline font-mono text-slate-400">
          {value.length}/{targetCode.length} chars
        </span>
      </div>
    </div>
  );
};
