import React, { useState } from 'react';
import { BatteryFull, CheckCircle2, Play, Signal, Smartphone, Wifi } from 'lucide-react';
import type { OutputPreviewKind } from '../types/curriculum';
import type { RunResult } from '../utils/codeRunner';
import { executeSqlScript } from '../utils/sqlEngine';
import { FlutterPlayground } from './FlutterPlayground';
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
  const [phoneSize, setPhoneSize] = useState<'standard' | 'compact'>('standard');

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

  const frameSizeClasses =
    phoneSize === 'standard'
      ? 'max-w-[375px] h-[680px]'
      : 'max-w-[330px] h-[560px]';

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-4 flex w-full flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Smartphone className="h-4 w-4 text-sky-600" />
          Live Mobile Screen ({phoneSize === 'standard' ? '375×680' : '330×560'})
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setPhoneSize('standard')}
              className={`rounded-md px-2 py-1 transition cursor-pointer ${
                phoneSize === 'standard' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Phone 375px
            </button>
            <button
              type="button"
              onClick={() => setPhoneSize('compact')}
              className={`rounded-md px-2 py-1 transition cursor-pointer ${
                phoneSize === 'compact' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Compact
            </button>
          </div>

          <button
            type="button"
            onClick={onRun}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            <Play className="h-3 w-3 fill-white" />
            Run &amp; Refresh
          </button>
        </div>
      </div>

      {/* Realistic Smartphone Chassis */}
      <div
        className={`w-full ${frameSizeClasses} flex flex-col rounded-[46px] border-[8px] border-slate-900 bg-slate-900 p-1 shadow-2xl shadow-slate-900/20 transition-all duration-200`}
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-[36px] bg-white">
          {/* Phone Status Bar + Dynamic Island */}
          <div className="flex shrink-0 items-center justify-between bg-slate-950 px-5 py-2.5 text-[11px] font-semibold text-white">
            <span>9:41</span>
            <div className="flex h-4 w-20 items-center justify-end rounded-full bg-slate-900 px-2 border border-slate-800">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-900/80" />
            </div>
            <div className="flex items-center gap-1.5">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <BatteryFull className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Mobile App Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-sky-50/70 px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <LanguageLogo trackId={trackId} className="h-7 w-7 shrink-0 rounded-lg p-1" />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-slate-900">{trackName}</div>
                <div className="truncate text-[10px] text-slate-500">{lessonTitle}</div>
              </div>
            </div>
            <span className="shrink-0 rounded-md border border-sky-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-sky-700">
              {languageLabel}
            </span>
          </div>

          {/* Tall Scrollable Phone Screen Body */}
          <div className="flex flex-1 flex-col overflow-y-auto bg-white">
            {isWebRender ? (
              <iframe
                title="Live Mobile Web Output"
                sandbox=""
                className="h-full min-h-[460px] w-full flex-1 border-0 bg-white"
                srcDoc={
                  previewKind === 'mobile-html'
                    ? buildHtmlSrcDoc(effectiveCode)
                    : buildCssSrcDoc(effectiveCode)
                }
              />
            ) : isMobileAppRender && mobileTemplate ? (
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex flex-1 flex-col">
                  <MobilePreviewScreens template={mobileTemplate} code={effectiveCode} />
                </div>
                {previewKind === 'mobile-flutter' && (
                  <FlutterPlayground initialTitle={lessonTitle.split('—')[0].trim()} />
                )}
              </div>
            ) : isSqlRender && liveSqlResult ? (
              <div className="p-3.5">
                <SqlTableView result={liveSqlResult} compact />
              </div>
            ) : (
              <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50/60 px-3 py-2.5">
                    <span className="text-[11px] font-semibold text-slate-700">
                      {runResult
                        ? runResult.error
                          ? 'Runtime / Syntax Issue'
                          : 'Executed Output'
                        : 'Preview Output (Click Run to test yours)'}
                    </span>
                    {(!runResult || runResult.success) && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    )}
                  </div>

                  <pre
                    className={`min-h-[320px] whitespace-pre-wrap break-words rounded-2xl border p-3.5 font-mono text-xs leading-relaxed ${
                      runResult?.error
                        ? 'border-rose-200 bg-rose-50 text-rose-700'
                        : 'border-slate-800 bg-slate-900 text-sky-100'
                    }`}
                  >
                    {outputText}
                  </pre>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-400">
                  <span>Viewport: {phoneSize === 'standard' ? '375px' : '330px'} Mobile</span>
                  <span>{userCode.trim() ? 'Live Buffer' : 'Reference Preview'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom iOS/Android Home Gesture Bar */}
          <div className="flex shrink-0 justify-center border-t border-slate-100 bg-white py-2.5">
            <div className="h-1.5 w-28 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
};
