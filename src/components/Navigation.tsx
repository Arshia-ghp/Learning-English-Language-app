import {
  PlusCircle,
  BookOpen,
  Brain,
  BarChart3,
  Settings,
  Sun,
  Moon,
  RefreshCw,
  WifiOff,
  Cloud
} from 'lucide-react';
import { Accent, TabId } from '../types';
import { toFaDigits } from '../lib/jalali';

interface NavigationProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  dueCount: number;
  pendingCount: number;
  online: boolean;
  darkMode: boolean;
  onToggleDark: () => void;
  accent: Accent;
  onChangeAccent: (acc: Accent) => void;
  cloudConnected: boolean;
  syncing: boolean;
  onSyncNow: () => void;
}

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: typeof PlusCircle }> = [
  { id: 'add', label: 'ثبت', icon: PlusCircle },
  { id: 'library', label: 'بانک من', icon: BookOpen },
  { id: 'review', label: 'مرور', icon: Brain },
  { id: 'stats', label: 'آمار', icon: BarChart3 },
  { id: 'settings', label: 'تنظیمات', icon: Settings }
];

const LOGO_URL = `${import.meta.env.BASE_URL}logo.png`;

export function Navigation({
  activeTab,
  onSelectTab,
  dueCount,
  pendingCount,
  online,
  darkMode,
  onToggleDark,
  accent,
  onChangeAccent,
  cloudConnected,
  syncing,
  onSyncNow
}: NavigationProps) {
  return (
    <>
      {/* هدر موبایل و تبلت */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/95 dark:bg-[#111827]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center">
              <img src={LOGO_URL} alt="LLN" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                LLN
              </h1>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 dark:text-slate-400 font-medium">
                {online ? (
                  cloudConnected ? (
                    <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-0.5">
                      <Cloud className="w-3 h-3" />
                      {pendingCount > 0
                        ? `${toFaDigits(pendingCount)} مورد در انتظار سینک`
                        : 'همگام با ابر'}
                    </span>
                  ) : (
                    <span>English Language Notebook</span>
                  )
                ) : (
                  <span className="text-amber-700 dark:text-amber-400 flex items-center gap-0.5">
                    <WifiOff className="w-3 h-3" />
                    حالت آفلاین فعال
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 overflow-hidden text-[11px] font-bold">
              <button
                type="button"
                onClick={() => onChangeAccent('en-US')}
                className={`px-2 py-1 transition ${
                  accent === 'en-US'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                US
              </button>
              <button
                type="button"
                onClick={() => onChangeAccent('en-GB')}
                className={`px-2 py-1 transition ${
                  accent === 'en-GB'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                UK
              </button>
            </div>

            {cloudConnected && (
              <button
                type="button"
                onClick={onSyncNow}
                disabled={syncing || !online}
                className="btn-3d p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-indigo-700 dark:text-indigo-300 disabled:opacity-40"
                title="همگام‌سازی ابری"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              </button>
            )}

            <button
              type="button"
              onClick={onToggleDark}
              className="btn-3d p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              title="حالت شب / روز"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-700" />}
            </button>
          </div>
        </div>
      </header>

      {/* سایدبار دسکتاپ */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:right-0 bg-white dark:bg-[#111827] border-l border-slate-200 dark:border-slate-800 p-4 z-30">
        <div className="flex items-center gap-3 px-2 py-2 mb-6">
          <div className="w-12 h-12 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 overflow-hidden">
            <img src={LOGO_URL} alt="LLN" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-black text-lg tracking-tight text-slate-900 dark:text-white">
              LLN
            </div>
            <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wide">
              English Language Notebook
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`btn-3d w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                  {item.label}
                </span>
                {item.id === 'review' && dueCount > 0 && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    }`}
                  >
                    {toFaDigits(dueCount)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs px-1">
            <span className="text-slate-600 dark:text-slate-400">لهجه تلفظ</span>
            <div className="flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 overflow-hidden font-bold">
              <button
                type="button"
                onClick={() => onChangeAccent('en-US')}
                className={`px-2.5 py-1 ${
                  accent === 'en-US' ? 'bg-indigo-600 text-white' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                US
              </button>
              <button
                type="button"
                onClick={() => onChangeAccent('en-GB')}
                className={`px-2.5 py-1 ${
                  accent === 'en-GB' ? 'bg-indigo-600 text-white' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                UK
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDark}
              className="btn-3d flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-700" />}
              {darkMode ? 'حالت روشن' : 'حالت شب'}
            </button>

            {cloudConnected && (
              <button
                type="button"
                onClick={onSyncNow}
                disabled={syncing || !online}
                className="btn-3d flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold disabled:opacity-40"
                title="همگام‌سازی ابری"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                سینک
              </button>
            )}
          </div>

          <div className="text-[11px] text-center text-slate-600 dark:text-slate-400">
            {!online ? (
              <span className="text-amber-700 dark:text-amber-400 font-semibold">● آفلاین (ذخیره روی دستگاه)</span>
            ) : cloudConnected ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                ● آنلاین {pendingCount > 0 ? `(${toFaDigits(pendingCount)} در انتظار)` : '(همگام)'}
              </span>
            ) : (
              <span>● آنلاین (ذخیره‌سازی محلی)</span>
            )}
          </div>
        </div>
      </aside>

      {/* منوی ناوبری شناور پایین موبایل */}
      <nav className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-lg bg-white/95 dark:bg-[#111827]/95 backdrop-blur rounded-2xl border border-slate-200 dark:border-slate-800 px-2 py-2 shadow-lg">
        <div className="flex items-center justify-around gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl transition-all ${
                  active
                    ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
                  {item.id === 'review' && dueCount > 0 && (
                    <span className="absolute -top-1.5 -left-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {toFaDigits(dueCount > 99 ? '99+' : dueCount)}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
