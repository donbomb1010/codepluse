import React, { useState } from 'react';
import { Check, Minus, Plus, RefreshCw, ShoppingCart, User, Verified, Wifi } from 'lucide-react';

interface MobilePreviewScreensProps {
  template: string;
  code: string;
}

function extractStringMatch(code: string, pattern: RegExp, fallback: string): string {
  const m = code.match(pattern);
  return m && m[1] ? m[1] : fallback;
}

export const MobilePreviewScreens: React.FC<MobilePreviewScreensProps> = ({ template, code }) => {
  // Interactive state shared across templates
  const [count, setCount] = useState(1);
  const [darkAccent, setDarkAccent] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Build UI', done: true },
    { id: 2, label: 'Connect API', done: false },
    { id: 3, label: 'Ship Release', done: false }
  ]);
  const [email, setEmail] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [cartQty, setCartQty] = useState(1);
  const [blocState, setBlocState] = useState<'Initial' | 'Loading' | 'Loaded'>('Loaded');
  const [blocOrders, setBlocOrders] = useState(2);
  const [apiStatus, setApiStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('success');
  const [apiUsers, setApiUsers] = useState([
    { id: 1, name: 'Aarav Sharma', role: 'Mobile Lead' },
    { id: 2, name: 'Maya Verma', role: 'Backend API' },
    { id: 3, name: 'Rohan Patel', role: 'DevOps' }
  ]);

  // Flutter: Profile StatelessWidget
  if (template === 'flutter-profile') {
    const name = extractStringMatch(code, /name\s*=\s*['"]([^'"]+)['"]/, 'Aarav Sharma');
    const role = extractStringMatch(code, /role\s*=\s*['"]([^'"]+)['"]/, 'Senior Flutter Dev');

    return (
      <div className="p-4 space-y-4 bg-slate-50 min-h-[260px]">
        <div className="rounded-xl bg-sky-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-xs">
          Flutter Material Profile
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-sky-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-sky-700 font-bold">
              {name.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{name}</div>
              <div className="text-xs text-slate-500">{role}</div>
            </div>
          </div>
          <Verified className="h-5 w-5 text-sky-600" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-[11px] text-slate-500">
          StatelessWidget builds directly from immutable properties. Edit <code className="text-sky-700">name</code> or <code className="text-sky-700">role</code> in code to see live updates.
        </div>
      </div>
    );
  }

  // Flutter: StatefulWidget Counter
  if (template === 'flutter-counter') {
    const title = extractStringMatch(code, /title\s*=\s*['"]([^'"]+)['"]/, 'Daily Practice Reps');

    return (
      <div className={`flex min-h-[260px] flex-col justify-between transition-colors ${darkAccent ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
        <div className="flex items-center justify-between bg-sky-600 px-4 py-3 text-white">
          <span className="text-xs font-bold truncate">{title}</span>
          <button
            type="button"
            onClick={() => setDarkAccent((d) => !d)}
            className="rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-semibold cursor-pointer"
          >
            {darkAccent ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="flex flex-col items-center justify-center py-8">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600">
            StatefulWidget State
          </span>
          <div className="mt-1 text-4xl font-extrabold">{count}</div>
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCount((c) => Math.max(0, c - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setCount((c) => c + 1)}
              className="flex h-9 px-4 items-center gap-1 rounded-full bg-sky-600 text-xs font-bold text-white shadow-sm hover:bg-sky-700 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              setState()
            </button>
          </div>
        </div>

        <div className="px-4 pb-3 text-center text-[10px] opacity-60">
          Tap + to trigger State.setState() rebuild
        </div>
      </div>
    );
  }

  // Flutter: Wallet Dashboard
  if (template === 'flutter-wallet') {
    const balance = extractStringMatch(code, /balance\s*=\s*['"]([^'"]+)['"]/, '$4,820.00');
    const account = extractStringMatch(code, /account\s*=\s*['"]([^'"]+)['"]/, 'Main Business');

    return (
      <div className="p-4 space-y-3 bg-slate-50 min-h-[260px]">
        <div className="rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 p-4 text-white shadow-sm">
          <div className="text-[11px] opacity-85">{account}</div>
          <div className="mt-1 text-2xl font-extrabold">{balance}</div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setSubmittedMsg('Sent $50 via Flutter Row action')}
              className="flex-1 rounded-lg bg-white/20 py-1.5 text-xs font-semibold hover:bg-white/30 cursor-pointer"
            >
              Send
            </button>
            <button
              type="button"
              onClick={() => setSubmittedMsg('Payment link copied')}
              className="flex-1 rounded-lg bg-white text-sky-700 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Request
            </button>
          </div>
        </div>

        {submittedMsg && (
          <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-medium text-sky-800">
            {submittedMsg}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-[10px] text-slate-400">Income</div>
            <div className="text-sm font-bold text-emerald-600">+$2,410</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-[10px] text-slate-400">Expenses</div>
            <div className="text-sm font-bold text-slate-700">-$640</div>
          </div>
        </div>
      </div>
    );
  }

  // Flutter ListView OR RN FlatList
  if (template === 'flutter-list' || template === 'rn-flatlist') {
    return (
      <div className="p-3.5 space-y-2.5 bg-slate-50 min-h-[260px]">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-800">
            {template === 'flutter-list' ? 'ListView.builder Feed' : 'FlatList Feed'}
          </span>
          <span className="text-[11px] font-semibold text-sky-700">
            {tasks.filter((t) => t.done).length}/{tasks.length} done
          </span>
        </div>

        <div className="space-y-2">
          {tasks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                setTasks((prev) =>
                  prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x))
                )
              }
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition hover:border-sky-300 cursor-pointer"
            >
              <span
                className={`text-xs font-semibold ${
                  t.done ? 'line-through text-slate-400' : 'text-slate-800'
                }`}
              >
                {t.label}
              </span>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                  t.done
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {t.done && <Check className="h-3 w-3" />}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Flutter Login OR RN Auth Screen
  if (template === 'flutter-login' || template === 'rn-login') {
    const heading = extractStringMatch(code, /heading\s*=\s*['"]([^'"]+)['"]/, 'Sign In to Workspace');
    return (
      <div className="p-4 bg-slate-50 min-h-[260px] flex flex-col justify-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-2xs">
          <div className="text-sm font-bold text-slate-900">{heading}</div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmittedMsg(null);
              }}
              placeholder="dev@company.com"
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-sky-500"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              setSubmittedMsg(
                email.includes('@')
                  ? `Authenticated as ${email}`
                  : 'Please enter a valid email address'
              )
            }
            className="w-full rounded-lg bg-sky-600 py-2 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
          >
            Sign In
          </button>
          {submittedMsg && (
            <div
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
                submittedMsg.startsWith('Authenticated')
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {submittedMsg}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Flutter Tabs Shell
  if (template === 'flutter-tabs') {
    const tabNames = ['Home', 'Modules', 'Profile'];
    return (
      <div className="flex min-h-[260px] flex-col justify-between bg-slate-50">
        <div className="bg-sky-600 px-4 py-2.5 text-xs font-bold text-white">
          {tabNames[activeTab]} Screen
        </div>

        <div className="flex-1 p-4 flex flex-col items-center justify-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 mb-2">
            <User className="h-6 w-6" />
          </div>
          <div className="text-sm font-bold text-slate-900">{tabNames[activeTab]} Tab Active</div>
          <div className="mt-1 text-xs text-slate-500">
            NavigationBar selectedIndex = {activeTab}
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-slate-200 bg-white">
          {tabNames.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`py-2.5 text-[11px] font-bold cursor-pointer ${
                activeTab === i ? 'text-sky-600 bg-sky-50/60' : 'text-slate-500'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Flutter BLoC / Cubit Interactive Screen
  if (template === 'flutter-bloc') {
    return (
      <div className="p-4 space-y-3 bg-slate-50 min-h-[260px]">
        <div className="flex items-center justify-between rounded-xl bg-sky-600 px-3.5 py-2.5 text-white">
          <span className="text-xs font-bold">OrderCubit (BLoC)</span>
          <span className="rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-semibold">
            State: {blocState}
          </span>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-white p-4 text-center space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            BlocBuilder Stream Output
          </div>
          {blocState === 'Loading' ? (
            <div className="py-3 text-xs font-semibold text-sky-600">Processing BLoC Event...</div>
          ) : (
            <div className="text-3xl font-extrabold text-slate-900">Orders: {blocOrders}</div>
          )}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setBlocState('Loaded');
                setBlocOrders((o) => o + 1);
              }}
              className="flex-1 rounded-lg bg-sky-600 py-2 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
            >
              emit(addItem)
            </button>
            <button
              type="button"
              onClick={() => {
                setBlocState('Initial');
                setBlocOrders(0);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-[11px] font-mono text-slate-600">
          Event &rarr; Cubit.emit(state) &rarr; BlocBuilder UI
        </div>
      </div>
    );
  }

  // Flutter / RN REST API Screen
  if (template === 'flutter-rest-api') {
    const triggerFetch = (simulateErr = false) => {
      setApiStatus('loading');
      setTimeout(() => {
        if (simulateErr) {
          setApiStatus('error');
        } else {
          setApiUsers([
            { id: 1, name: 'Aarav Sharma', role: 'Mobile Lead' },
            { id: 2, name: 'Maya Verma', role: 'Backend API' },
            { id: 3, name: 'Rohan Patel', role: 'DevOps' }
          ]);
          setApiStatus('success');
        }
      }, 350);
    };

    return (
      <div className="p-3.5 space-y-2.5 bg-slate-50 min-h-[260px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Wifi className="h-3.5 w-3.5 text-sky-600" />
            GET /api/users (200 OK)
          </div>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => triggerFetch(false)}
              className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2 py-1 text-[10px] font-bold text-white hover:bg-sky-700 cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              Fetch
            </button>
            <button
              type="button"
              onClick={() => triggerFetch(true)}
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
            >
              Test 500
            </button>
          </div>
        </div>

        {apiStatus === 'loading' ? (
          <div className="rounded-xl border border-sky-100 bg-white p-6 text-center text-xs font-semibold text-sky-600">
            Loading JSON from REST endpoint...
          </div>
        ) : apiStatus === 'error' ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-center space-y-2">
            <div className="text-xs font-bold text-rose-700">HTTP 500: Connection failed</div>
            <button
              type="button"
              onClick={() => triggerFetch(false)}
              className="rounded-lg bg-rose-600 px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
            >
              Retry Request
            </button>
          </div>
        ) : (
          <div className="space-y-1.5">
            {apiUsers.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900">{u.name}</div>
                  <div className="text-[10px] text-slate-500">{u.role}</div>
                </div>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  JSON #{u.id}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Flutter Cart OR RN Cart
  if (template === 'flutter-cart' || template === 'rn-cart') {
    const unitPrice = template === 'flutter-cart' ? 89 : 49;
    const extra = template === 'flutter-cart' ? 45 : 0;
    const total = unitPrice * cartQty + extra;

    return (
      <div className="flex min-h-[260px] flex-col justify-between bg-slate-50 p-3.5">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <ShoppingCart className="h-4 w-4 text-sky-600" />
            Production Mobile Cart
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
            <div>
              <div className="text-xs font-bold text-slate-900">
                {template === 'flutter-cart' ? 'Pro Keyboard' : 'Wireless Mouse'}
              </div>
              <div className="text-[11px] text-slate-500">${unitPrice} each</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCartQty((q) => Math.max(1, q - 1))}
                className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-slate-50 cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="text-xs font-bold">{cartQty}</span>
              <button
                type="button"
                onClick={() => setCartQty((q) => q + 1)}
                className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-600 text-white cursor-pointer"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          {template === 'flutter-cart' && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
              <span className="text-xs font-semibold text-slate-700">USB-C Hub</span>
              <span className="text-xs font-bold text-slate-900">$45</span>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-sky-200 bg-white p-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-slate-400">Derived Total</div>
            <div className="text-base font-extrabold text-slate-900">${total}</div>
          </div>
          <button
            type="button"
            onClick={() => setSubmittedMsg(`Order confirmed: $${total}`)}
            className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
          >
            Checkout
          </button>
        </div>
        {submittedMsg && (
          <div className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-center text-[11px] font-semibold text-emerald-700">
            {submittedMsg}
          </div>
        )}
      </div>
    );
  }

  // React Native Hello / Profile / Counter defaults
  if (template === 'rn-hello') {
    const title = extractStringMatch(code, /title\s*=\s*['"]([^'"]+)['"]/, 'Hello, React Native!');
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center p-5 text-center bg-white">
        <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3">
          <div className="text-sm font-bold text-slate-900">{title}</div>
          <div className="mt-1 text-[11px] text-sky-700">SafeAreaView &rarr; View &rarr; Text</div>
        </div>
      </div>
    );
  }

  if (template === 'rn-profile') {
    return (
      <div className="p-4 bg-slate-50 min-h-[260px] flex items-center">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-base font-bold text-slate-900">Maya Verma</div>
          <div className="mt-1 text-xs font-semibold text-sky-600">React Native Engineer</div>
          <div className="mt-3 flex gap-2">
            <span className="rounded-md bg-sky-50 px-2 py-1 text-[10px] font-semibold text-sky-700">iOS</span>
            <span className="rounded-md bg-sky-50 px-2 py-1 text-[10px] font-semibold text-sky-700">Android</span>
          </div>
        </div>
      </div>
    );
  }

  // rn-counter
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center p-5 text-center bg-white space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wider text-sky-700">
        useState Native Counter
      </div>
      <div className="text-3xl font-extrabold text-slate-900">Streak: {count} days</div>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
      >
        Add Day
      </button>
    </div>
  );
};
