import React from 'react';
import { CheckCircle2, Play, Smartphone, Wifi } from 'lucide-react';
import type { OutputPreviewKind } from '../types/curriculum';
import type { RunResult } from '../utils/codeRunner';
import { executeSqlScript } from '../utils/sqlEngine';
import { LanguageLogo } from './LanguageLogo';
import { MobilePreviewScreens } from './MobilePreviewScreens';
import { SqlTableView } from './SqlTableView';

interface MobileOutputScreenProps {
  trackId: string;
  trackName: string;
  lessonTitle: string;
  languageLabel: string;
  previewKind?: OutputPreviewKind;
  mobileTemplate?: string;
  userCode: string;
  targetCode: string;
  expectedOutput: string;
  runResult: RunResult | null;
  onRun: () => void;
}

function buildHtmlSrcDoc(html: string): string {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { margin: 0; background: #ffffff; font-family: system-ui, -apple-system, sans-serif; }
    </style>
  </head>
  <body>${html}</body>
</html>`;
}

function buildCssSrcDoc(css: string): string {
  const isGrid = css.includes('.grid') || css.includes('.tile');
  const demoBody = isGrid
    ? `<div class="grid">
         <div class="tile">Users: 1,240</div>
         <div class="tile">Uptime: 99.9%</div>
         <div class="tile">Latency: 18ms</div>
         <div class="tile">Builds: 42</div>
       </div>`
    : `<div class="card">
         <div>
           <div style="font-weight:700;color:#0f172a;font-size:15px;">Production Build</div>
           <div style="color:#64748b;font-size:12px;margin-top:2px;">Flexbox Mobile Card</div>
         </div>
         <span class="badge">Active</span>
       </div>`;

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { margin: 0; background: #f8fafc; min-height: 100vh; }
      ${css}
    </style>
  </head>
  <body>${demoBody}</body>
</html>`;
}

export const MobileOutputScreen: React.FC<MobileOutputScreenProps> = ({
  trackId,
  trackName,
  lessonTitle,
  languageLabel,
  previewKind = 'console',
  mobileTemplate,
  userCode,
  targetCode,
  expectedOutput,
  runResult,
  onRun
}) => {
  const effectiveCode = userCode.trim().length > 0 ? userCode : targetCode;
  const isWebRender = previewKind === 'mobile-html' || previewKind === 'mobile-css';
  const isMobileAppRender =
    (previewKind === 'mobile-flutter' || previewKind === 'mobile-rn') && Boolean(mobileTemplate);
  const isSqlRender = previewKind === 'sql-table' || languageLabel.toLowerCase() === 'sql';

  const outputText = runResult
    ? runResult.error
      ? runResult.error
      : runResult.output
    : expectedOutput;

  const liveSqlResult = isSqlRender
    ? runResult?.sqlResult || executeSqlScript(effectiveCode)
    : null;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex w-full items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Smartphone className="h-4 w-4 text-sky-600" />
          Live Mobile Screen Output
        </div>
        <button
          type="button"
          onClick={onRun}
          className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-700 cursor-pointer"
        >
          <Play className="h-3 w-3 fill-white" />
          Run &amp; Refresh
        </button>
      </div>

      {/* Smartphone Frame */}
      <div className="w-full max-w-[330px] overflow-hidden rounded-[34px] border-[6px] border-slate-800 bg-white shadow-xl shadow-slate-900/10">
        {/* Phone Status Bar */}
        <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-[10px] font-semibold text-white">
          <span>9:41</span>
          <div className="h-3 w-16 rounded-full bg-slate-800" />
          <div className="flex items-center gap-1.5">
            <Wifi className="h-3 w-3" />
            <span>100%</span>
          </div>
        </div>

        {/* Mobile App Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-sky-50/60 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <LanguageLogo trackId={trackId} className="h-6 w-6 shrink-0 rounded-lg p-1" />
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-slate-900">{trackName}</div>
              <div className="truncate text-[10px] text-slate-500">{lessonTitle}</div>
            </div>
          </div>
          <span className="shrink-0 rounded-md border border-sky-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-sky-700">
            {languageLabel}
          </span>
        </div>

        {/* Mobile Viewport Body */}
        <div className="min-h-[260px] max-h-[320px] overflow-auto bg-white">
          {isWebRender ? (
            <iframe
              title="Live Mobile Web Output"
              sandbox=""
              className="h-[260px] w-full border-0 bg-white"
              srcDoc={
                previewKind === 'mobile-html'
                  ? buildHtmlSrcDoc(effectiveCode)
                  : buildCssSrcDoc(effectiveCode)
              }
            />
          ) : isMobileAppRender && mobileTemplate ? (
            <MobilePreviewScreens template={mobileTemplate} code={effectiveCode} />
          ) : isSqlRender && liveSqlResult ? (
            <div className="p-3">
              <SqlTableView result={liveSqlResult} compact />
            </div>
          ) : (
            <div className="space-y-3 p-3.5">
              <div className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50/50 px-3 py-2">
                <span className="text-[11px] font-semibold text-slate-600">
                  {runResult
                    ? runResult.error
                      ? 'Runtime / Syntax Issue'
                      : 'Executed Output'
                    : 'Preview Output (Click Run to test yours)'}
                </span>
                {(!runResult || runResult.success) && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                )}
              </div>

              <pre
                className={`min-h-[140px] whitespace-pre-wrap break-words rounded-xl border p-3 font-mono text-xs leading-relaxed ${
                  runResult?.error
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-slate-900 text-sky-100'
                }`}
              >
                {outputText}
              </pre>

              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Viewport: 330px Mobile</span>
                <span>{userCode.trim() ? 'Live Buffer' : 'Reference Preview'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Home Indicator */}
        <div className="flex justify-center border-t border-slate-100 bg-white py-2">
          <div className="h-1 w-24 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
};
