import React, { useState } from 'react';
import { Sliders } from 'lucide-react';

interface FlutterPlaygroundProps {
  initialTitle?: string;
}

export const FlutterPlayground: React.FC<FlutterPlaygroundProps> = ({
  initialTitle = 'Flutter Widget Playground'
}) => {
  const [padding, setPadding] = useState(16);
  const [radius, setRadius] = useState(14);
  const [fontSize, setFontSize] = useState(15);
  const [elevation, setElevation] = useState(2);
  const [alignment, setAlignment] = useState<'start' | 'center' | 'space-between'>('space-between');
  const [bgHex, setBgHex] = useState('#e0f2fe');

  return (
    <div className="border-t border-slate-200 bg-slate-50/90 p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-800">
          <Sliders className="h-3.5 w-3.5 text-sky-600" />
          Widget Property Playground
        </div>
        <span className="text-[10px] font-mono text-slate-500">Live Preview</span>
      </div>

      {/* Live Preview Container */}
      <div
        style={{
          padding: `${padding}px`,
          borderRadius: `${radius}px`,
          backgroundColor: bgHex,
          boxShadow:
            elevation === 0
              ? 'none'
              : elevation === 1
              ? '0 1px 3px rgba(15,23,42,0.08)'
              : '0 6px 14px rgba(2,132,199,0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: alignment
        }}
        className="border border-sky-200 transition-all duration-150"
      >
        <span style={{ fontSize: `${fontSize}px` }} className="font-bold text-slate-900">
          {initialTitle}
        </span>
        <span className="rounded-full bg-sky-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
          Widget
        </span>
      </div>

      {/* Property Controls */}
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <label className="flex flex-col gap-0.5 text-slate-600 font-semibold">
          Padding: {padding}px
          <input
            type="range"
            min={6}
            max={28}
            value={padding}
            onChange={(e) => setPadding(Number(e.target.value))}
            className="accent-sky-600"
          />
        </label>
        <label className="flex flex-col gap-0.5 text-slate-600 font-semibold">
          BorderRadius: {radius}px
          <input
            type="range"
            min={0}
            max={28}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="accent-sky-600"
          />
        </label>
        <label className="flex flex-col gap-0.5 text-slate-600 font-semibold">
          FontSize: {fontSize}px
          <input
            type="range"
            min={11}
            max={20}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="accent-sky-600"
          />
        </label>
        <label className="flex flex-col gap-0.5 text-slate-600 font-semibold">
          Row Alignment
          <select
            value={alignment}
            onChange={(e) => setAlignment(e.target.value as 'start' | 'center' | 'space-between')}
            className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px]"
          >
            <option value="space-between">spaceBetween</option>
            <option value="center">center</option>
            <option value="start">start</option>
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-1.5">
          {[
            { label: 'Sky', hex: '#e0f2fe' },
            { label: 'White', hex: '#ffffff' },
            { label: 'Slate', hex: '#f1f5f9' }
          ].map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setBgHex(c.hex)}
              className={`rounded border px-2 py-0.5 font-semibold cursor-pointer ${
                bgHex === c.hex ? 'border-sky-600 bg-sky-50 text-sky-800' : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setElevation((e) => (e + 1) % 3)}
          className="rounded border border-slate-200 bg-white px-2 py-0.5 font-semibold text-slate-600 cursor-pointer"
        >
          Elevation: {elevation}
        </button>
      </div>
    </div>
  );
};
