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
      <header className="lg:hidden sticky top-0 z-40 glass-card border-b border-slate-200/80 dark:border-white/5 px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1.5px] shadow-sm">
              <div className="w-full h-full bg-white dark:bg-[#11092a] rounded-[10px] overflow-hidden flex items-center justify-center">
                <img src={LOGO_URL} alt="LLN" className="w-full h-full object-cover" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-cyan-400 rounded-full border-2 border-white dark:border-[#0b0819]" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-900 dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r dark:from-white dark:via-indigo-100 dark:to-cyan-300 leading-tight">
                LLN
              </h1>
              <div className="flex items-center gap-1.5 text-[10px] text-indigo-600 dark:text-cyan-300/90 font-medium">
                {online ? (
                  cloudConnected ? (
                    <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                      <Cloud className="w-3 h-3" />
                      {pendingCount > 0
                        ? `${toFaDigits(pendingCount)} مورد در انتظار سینک`
                        : 'همگام با ابر'}
                    </span>
                  ) : (
                    <span>English Language Notebook</span>
                  )
                ) : (
                  <span className="text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                    <WifiOff className="w-3 h-3" />
                    حالت آفلاین فعال
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#15102b]/80 overflow-hidden text-[11px] font-bold">
              <button
                type="button"
                onClick={() => onChangeAccent('en-US')}
                className={`px-2 py-1 transition ${
                  accent === 'en-US'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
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
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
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
                className="btn-3d p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-indigo-600 dark:text-cyan-300 disabled:opacity-40"
                title="همگام‌سازی ابری"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              </button>
            )}

            <button
              type="button"
              onClick={onToggleDark}
              className="btn-3d p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
              title="حالت شب / روز"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* سایدبار دسکتاپ */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:right-0 glass-card border-l border-slate-200 dark:border-white/10 p-4 z-30">
        <div className="flex items-center gap-3 px-2 py-2 mb-6">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1.5px] shadow-sm">
            <div className="w-full h-full bg-white dark:bg-[#11092a] rounded-[14px] overflow-hidden">
              <img src={LOGO_URL} alt="LLN" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <div className="font-black text-lg tracking-tight text-slate-900 dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r dark:from-white dark:via-indigo-100 dark:to-cyan-300">
              LLN
            </div>
            <div className="text-[10px] text-indigo-600 dark:text-cyan-400 font-semibold uppercase tracking-wide">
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
                    ? 'bg-indigo-600 text-white shadow-sm dark:bg-gradient-to-r dark:from-indigo-600/80 dark:to-cyan-500/30 dark:border dark:border-cyan-400/30'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${active ? 'text-white dark:text-cyan-300' : ''}`} />
                  {item.label}
                </span>
                {item.id === 'review' && dueCount > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-rose-100 text-rose-700 dark:bg-fuchsia-500/20 dark:text-fuchsia-300">
                    {toFaDigits(dueCount)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-2.5">
          <div className="flex items-center justify-between text-xs px-1">
            <span className="text-slate-500 dark:text-slate-400">لهجه تلفظ</span>
            <div className="flex rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#15102b] overflow-hidden font-bold">
              <button
                type="button"
                onClick={() => onChangeAccent('en-US')}
                className={`px-2.5 py-1 ${
                  accent === 'en-US' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                US
              </button>
              <button
                type="button"
                onClick={() => onChangeAccent('en-GB')}
                className={`px-2.5 py-1 ${
                  accent === 'en-GB' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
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
              className="btn-3d flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/10"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              {darkMode ? 'حالت روشن' : 'حالت شب'}
            </button>

            {cloudConnected && (
              <button
                type="button"
                onClick={onSyncNow}
                disabled={syncing || !online}
                className="btn-3d flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-50 dark:bg-cyan-500/15 border border-indigo-200 dark:border-cyan-400/30 text-indigo-700 dark:text-cyan-300 text-xs font-bold disabled:opacity-40"
                title="همگام‌سازی ابری"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                سینک
              </button>
            )}
          </div>

          <div className="text-[11px] text-center text-slate-500 dark:text-slate-400">
            {!online ? (
              <span className="text-amber-600 dark:text-amber-400 font-semibold">● آفلاین (ذخیره روی دستگاه)</span>
            ) : cloudConnected ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                ● آنلاین {pendingCount > 0 ? `(${toFaDigits(pendingCount)} در انتظار)` : '(همگام)'}
              </span>
            ) : (
              <span>● آنلاین (ذخیره‌سازی محلی)</span>
            )}
          </div>
        </div>
      </aside>

      {/* منوی ناوبری شناور پایین موبایل */}
      <nav className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-lg glass-card rounded-2xl border border-slate-200/90 dark:border-white/10 px-2 py-2 shadow-lg">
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
                    ? 'text-indigo-600 dark:text-cyan-300 scale-105 bg-indigo-50 dark:bg-white/5 font-bold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
                  {item.id === 'review' && dueCount > 0 && (
                    <span className="absolute -top-1.5 -left-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {toFaDigits(dueCount > 99 ? '99+' : dueCount)}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
                {active && (
                  <span className="absolute -bottom-1 w-6 h-[3px] bg-indigo-600 dark:bg-gradient-to-r dark:from-cyan-400 dark:to-indigo-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
