import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Shuffle, SkipForward } from 'lucide-react';
import type { VisualizerType } from '../types/curriculum';

interface DsaVisualizerProps {
  type: VisualizerType;
}

interface SortStep {
  arr: number[];
  active: number[];
  sorted: number[];
  message: string;
}

function generateSortSteps(type: VisualizerType, initial: number[]): SortStep[] {
  const arr = [...initial];
  const steps: SortStep[] = [
    { arr: [...arr], active: [], sorted: [], message: 'Initial unsorted array' }
  ];

  if (type === 'bubble-sort') {
    const sorted: number[] = [];
    for (let i = 0; i < arr.length - 1; i++) {
      let swapped = false;
      for (let j = 0; j < arr.length - 1 - i; j++) {
        steps.push({
          arr: [...arr],
          active: [j, j + 1],
          sorted: [...sorted],
          message: `Comparing ${arr[j]} and ${arr[j + 1]}`
        });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
          steps.push({
            arr: [...arr],
            active: [j, j + 1],
            sorted: [...sorted],
            message: `Swapped ${arr[j + 1]} and ${arr[j]}`
          });
        }
      }
      sorted.push(arr.length - 1 - i);
      if (!swapped) break;
    }
    steps.push({
      arr: [...arr],
      active: [],
      sorted: arr.map((_, idx) => idx),
      message: 'Array is completely sorted!'
    });
    return steps;
  }

  if (type === 'selection-sort') {
    const sorted: number[] = [];
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        steps.push({
          arr: [...arr],
          active: [minIdx, j],
          sorted: [...sorted],
          message: `Scanning min (${arr[minIdx]}) vs ${arr[j]}`
        });
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      sorted.push(i);
      steps.push({
        arr: [...arr],
        active: [i, minIdx],
        sorted: [...sorted],
        message: `Placed smallest (${arr[i]}) at index ${i}`
      });
    }
    steps.push({
      arr: [...arr],
      active: [],
      sorted: arr.map((_, idx) => idx),
      message: 'Selection Sort complete!'
    });
    return steps;
  }

  if (type === 'insertion-sort') {
    const sorted: number[] = [0];
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      steps.push({
        arr: [...arr],
        active: [i],
        sorted: [...sorted],
        message: `Picking key = ${key}`
      });
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        steps.push({
          arr: [...arr],
          active: [j, j + 1],
          sorted: [...sorted],
          message: `Shifting ${arr[j]} right to fit ${key}`
        });
        j--;
      }
      arr[j + 1] = key;
      sorted.push(i);
      steps.push({
        arr: [...arr],
        active: [j + 1],
        sorted: [...sorted],
        message: `Inserted ${key} at index ${j + 1}`
      });
    }
    steps.push({
      arr: [...arr],
      active: [],
      sorted: arr.map((_, idx) => idx),
      message: 'Insertion Sort complete!'
    });
    return steps;
  }

  // Merge sort / Quick sort step snapshots
  const sortedIndices: number[] = [];
  if (type === 'quick-sort') {
    const qs = (l: number, r: number) => {
      if (l >= r) {
        if (l === r) sortedIndices.push(l);
        return;
      }
      const pivot = arr[r];
      let pIdx = l;
      for (let i = l; i < r; i++) {
        steps.push({
          arr: [...arr],
          active: [i, r],
          sorted: [...sortedIndices],
          message: `Pivot ${pivot}: checking ${arr[i]}`
        });
        if (arr[i] < pivot) {
          [arr[i], arr[pIdx]] = [arr[pIdx], arr[i]];
          pIdx++;
        }
      }
      [arr[pIdx], arr[r]] = [arr[r], arr[pIdx]];
      sortedIndices.push(pIdx);
      steps.push({
        arr: [...arr],
        active: [pIdx],
        sorted: [...sortedIndices],
        message: `Pivot ${pivot} locked at index ${pIdx}`
      });
      qs(l, pIdx - 1);
      qs(pIdx + 1, r);
    };
    qs(0, arr.length - 1);
  } else {
    // Merge sort
    const ms = (l: number, r: number) => {
      if (l >= r) return;
      const mid = Math.floor((l + r) / 2);
      ms(l, mid);
      ms(mid + 1, r);
      const left = arr.slice(l, mid + 1);
      const right = arr.slice(mid + 1, r + 1);
      let i = 0,
        j = 0,
        k = l;
      while (i < left.length && j < right.length) {
        arr[k] = left[i] <= right[j] ? left[i++] : right[j++];
        steps.push({
          arr: [...arr],
          active: [k],
          sorted: l === 0 && r === arr.length - 1 ? Array.from({ length: k + 1 }, (_, x) => x) : [],
          message: `Merged ${arr[k]} into position ${k}`
        });
        k++;
      }
      while (i < left.length) arr[k++] = left[i++];
      while (j < right.length) arr[k++] = right[j++];
      steps.push({
        arr: [...arr],
        active: [],
        sorted: l === 0 && r === arr.length - 1 ? arr.map((_, idx) => idx) : [],
        message: `Merged range [${l}..${r}]`
      });
    };
    ms(0, arr.length - 1);
  }

  steps.push({
    arr: [...arr],
    active: [],
    sorted: arr.map((_, idx) => idx),
    message: 'Sorting complete!'
  });
  return steps;
}

const DEFAULT_BARS = [48, 18, 65, 29, 82, 36, 54];

export const DsaVisualizer: React.FC<DsaVisualizerProps> = ({ type }) => {
  if (type === 'none') return null;

  if (
    type === 'bubble-sort' ||
    type === 'selection-sort' ||
    type === 'insertion-sort' ||
    type === 'merge-sort' ||
    type === 'quick-sort'
  ) {
    return <SortingVisualizer key={type} type={type} />;
  }

  if (type === 'binary-search') return <BinarySearchVisualizer />;
  if (type === 'stack') return <StackVisualizer />;
  if (type === 'queue') return <QueueVisualizer />;
  if (type === 'linked-list') return <LinkedListVisualizer />;
  if (type === 'bst') return <BstVisualizer />;

  return null;
};

const SortingVisualizer: React.FC<{ type: VisualizerType }> = ({ type }) => {
  const [baseArray, setBaseArray] = useState<number[]>(DEFAULT_BARS);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(() => generateSortSteps(type, baseArray), [type, baseArray]);
  const current = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStepIdx((s) => {
        const next = Math.min(steps.length - 1, s + 1);
        if (next >= steps.length - 1) {
          setPlaying(false);
        }
        return next;
      });
    }, 520);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  const shuffle = () => {
    const next = Array.from({ length: 7 }, () => Math.floor(15 + Math.random() * 75));
    setBaseArray(next);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Live Algorithm Visualizer
          </div>
          <div className="mt-0.5 text-xs font-medium text-slate-600">{current.message}</div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
            title="Next step"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            title="Reset"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={shuffle}
            title="Shuffle values"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex h-32 items-end justify-center gap-2.5 px-2">
        {current.arr.map((val, idx) => {
          const isActive = current.active.includes(idx);
          const isSorted = current.sorted.includes(idx);
          return (
            <motion.div
              key={idx}
              layout
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="flex flex-1 max-w-[44px] flex-col items-center gap-1"
            >
              <span className="text-[11px] font-bold text-slate-700">{val}</span>
              <div
                style={{ height: `${Math.max(18, val)}px` }}
                className={`w-full rounded-t-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-sky-500 shadow-sm shadow-sky-400/50'
                    : isSorted
                    ? 'bg-emerald-400'
                    : 'bg-sky-200'
                }`}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
        <span>
          Step {stepIdx + 1} / {steps.length}
        </span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-sky-500" /> Active
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Sorted
          </span>
        </div>
      </div>
    </div>
  );
};

const BINARY_SEARCH_NUMS = [3, 8, 14, 21, 35, 49, 62];

const BinarySearchVisualizer: React.FC = () => {
  const nums = BINARY_SEARCH_NUMS;
  const [step, setStep] = useState(0);

  // Let's also allow searching 49 to demonstrate halving!
  const [searchVal, setSearchVal] = useState<number>(49);
  const trace = useMemo(() => {
    const list: { left: number; right: number; mid: number; msg: string; found?: boolean }[] = [];
    let l = 0,
      r = BINARY_SEARCH_NUMS.length - 1;
    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      if (BINARY_SEARCH_NUMS[m] === searchVal) {
        list.push({
          left: l,
          right: r,
          mid: m,
          found: true,
          msg: `mid=${m} (${BINARY_SEARCH_NUMS[m]}) matches ${searchVal}!`
        });
        break;
      } else if (BINARY_SEARCH_NUMS[m] < searchVal) {
        list.push({
          left: l,
          right: r,
          mid: m,
          msg: `${BINARY_SEARCH_NUMS[m]} < ${searchVal}: move left = ${m + 1}`
        });
        l = m + 1;
      } else {
        list.push({
          left: l,
          right: r,
          mid: m,
          msg: `${BINARY_SEARCH_NUMS[m]} > ${searchVal}: move right = ${m - 1}`
        });
        r = m - 1;
      }
    }
    return list;
  }, [searchVal]);

  const curr = trace[Math.min(step, trace.length - 1)];

  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Binary Search Window (Target: {searchVal})
          </div>
          <div className="mt-0.5 text-xs font-medium text-slate-600">{curr.msg}</div>
        </div>
        <div className="flex items-center gap-1.5">
          {[14, 21, 49].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setSearchVal(v);
                setStep(0);
              }}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                searchVal === v
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              Find {v}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setStep((s) => (s + 1) % trace.length)}
            className="rounded-lg bg-sky-100 px-2.5 py-1 text-[11px] font-semibold text-sky-800 hover:bg-sky-200 cursor-pointer"
          >
            Step &rarr;
          </button>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {nums.map((n, idx) => {
          const inWindow = idx >= curr.left && idx <= curr.right;
          const isMid = idx === curr.mid;
          return (
            <div key={n} className="flex flex-col items-center gap-1">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-bold transition ${
                  isMid && curr.found
                    ? 'border-emerald-400 bg-emerald-500 text-white shadow-sm'
                    : isMid
                    ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                    : inWindow
                    ? 'border-sky-200 bg-white text-slate-800'
                    : 'border-slate-100 bg-slate-100 text-slate-300'
                }`}
              >
                {n}
              </div>
              <span className="text-[10px] font-semibold text-slate-400">
                {idx === curr.mid ? 'mid' : idx === curr.left ? 'L' : idx === curr.right ? 'R' : idx}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StackVisualizer: React.FC = () => {
  const [items, setItems] = useState<string[]>(['(', '[']);
  const tokens = ['{', '(', '[', 'A', 'B', 'C'];

  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
          Interactive Stack (LIFO)
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (items.length < 5) {
                setItems([...items, tokens[items.length % tokens.length]]);
              }
            }}
            className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            push()
          </button>
          <button
            type="button"
            onClick={() => setItems(items.slice(0, -1))}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-sky-50 cursor-pointer"
          >
            pop()
          </button>
        </div>
      </div>

      <div className="mt-3 flex min-h-[110px] flex-col-reverse items-center justify-start gap-1.5 rounded-xl border border-dashed border-sky-200 bg-white/80 p-3">
        {items.length === 0 ? (
          <span className="my-auto text-xs text-slate-400">Empty stack — click push()</span>
        ) : (
          items.map((item, idx) => (
            <motion.div
              key={`${item}-${idx}`}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className={`flex w-36 items-center justify-between rounded-lg px-3 py-1.5 text-xs font-bold ${
                idx === items.length - 1
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              <span>{item}</span>
              {idx === items.length - 1 && <span className="text-[10px] opacity-90">TOP</span>}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const QueueVisualizer: React.FC = () => {
  const [items, setItems] = useState<string[]>(['Task A', 'Task B']);
  const [counter, setCounter] = useState(3);

  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
          Interactive Queue (FIFO)
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (items.length < 5) {
                setItems([...items, `Task ${String.fromCharCode(64 + counter)}`]);
                setCounter((c) => c + 1);
              }
            }}
            className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            enqueue()
          </button>
          <button
            type="button"
            onClick={() => setItems(items.slice(1))}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-sky-50 cursor-pointer"
          >
            dequeue()
          </button>
        </div>
      </div>

      <div className="mt-3 flex min-h-[70px] items-center justify-center gap-2 overflow-x-auto rounded-xl border border-dashed border-sky-200 bg-white/80 p-3">
        {items.length === 0 ? (
          <span className="text-xs text-slate-400">Empty queue — click enqueue()</span>
        ) : (
          items.map((item, idx) => (
            <motion.div
              key={item}
              layout
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`rounded-xl px-3 py-2 text-xs font-bold ${
                idx === 0 ? 'bg-sky-500 text-white' : 'bg-sky-100 text-sky-800'
              }`}
            >
              {item} {idx === 0 ? '(Front)' : ''}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const LinkedListVisualizer: React.FC = () => {
  const nodes = [10, 20, 30];
  const [curr, setCurr] = useState(0);

  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
          Linked List Pointer Walk
        </div>
        <button
          type="button"
          onClick={() => setCurr((c) => (c + 1) % (nodes.length + 1))}
          className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
        >
          curr = curr.next
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {nodes.map((val, idx) => (
          <React.Fragment key={val}>
            <div
              className={`flex items-center rounded-xl border px-3 py-2 text-xs font-bold transition ${
                curr === idx
                  ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                  : 'border-sky-200 bg-white text-slate-800'
              }`}
            >
              <span>{val}</span>
              <span className="ml-2 border-l border-current/25 pl-2 text-[10px] opacity-80">
                next
              </span>
            </div>
            <span className="text-sky-500 font-bold">&rarr;</span>
          </React.Fragment>
        ))}
        <span
          className={`rounded-lg px-2 py-1 text-xs font-mono font-semibold ${
            curr === nodes.length ? 'bg-emerald-100 text-emerald-700' : 'text-slate-400'
          }`}
        >
          null
        </span>
      </div>
    </div>
  );
};

const BstVisualizer: React.FC = () => {
  const [step, setStep] = useState(0);
  const path = ['root(15)', 'right(22)'];

  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
          BST Search Path (Target: 22)
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % 2)}
          className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
        >
          {step === 0 ? 'Compare 22 > 15 ->' : 'Reset'}
        </button>
      </div>

      <div className="mt-3 flex flex-col items-center">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${
            step === 0 ? 'bg-sky-500 text-white ring-4 ring-sky-200' : 'bg-sky-100 text-sky-800'
          }`}
        >
          15
        </div>
        <div className="flex w-28 justify-between text-sky-400 text-xs font-bold my-0.5">
          <span>/</span>
          <span>\</span>
        </div>
        <div className="flex w-32 justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-400">
            10
          </div>
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${
              step === 1
                ? 'bg-emerald-500 text-white ring-4 ring-emerald-200'
                : 'bg-sky-100 text-sky-800'
            }`}
          >
            22
          </div>
        </div>
        <div className="mt-2 text-[11px] font-medium text-slate-500">
          Active node: {path[step]}
        </div>
      </div>
    </div>
  );
};
