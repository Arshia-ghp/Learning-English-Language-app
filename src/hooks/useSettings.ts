import { useEffect, useState, useCallback } from 'react';
import { AppSettings } from '../types';
import { applyLlnTheme, getSavedLlnTheme, LlnThemeId } from '../lib/theme-manager';

const STORAGE_KEY = 'lexiflow_settings_v1';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'navy',
  darkMode: false,
  themePreset: 'obsidian' as any,
  accent: 'en-US',
  keepSession: true,
  lastSession: '',
  syncProvider: 'sheets',
  sheetsWebAppUrl: '',
  sheetsSecretPin: '',
  supabaseUrl: '',
  supabaseAnonKey: '',
  geminiApiKey: '',
  lastSyncedAt: null
};

function loadInitialSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const savedTheme = getSavedLlnTheme();
    if (!raw) return { ...DEFAULT_SETTINGS, themePreset: savedTheme as any };
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    const merged: AppSettings = {
      ...DEFAULT_SETTINGS,
      ...parsed,
      themePreset: (parsed.themePreset || savedTheme) as any
    };
    if (!parsed.syncProvider && parsed.supabaseUrl && parsed.supabaseAnonKey && !parsed.sheetsWebAppUrl) {
      merged.syncProvider = 'supabase';
    }
    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(loadInitialSettings);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      if (patch.themePreset) {
        applyLlnTheme(patch.themePreset as LlnThemeId, true);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const activeTheme = (settings.themePreset || getSavedLlnTheme()) as LlnThemeId;
    applyLlnTheme(activeTheme, true);

    const isLightTheme = activeTheme === 'paper' || activeTheme === 'nordic' || activeTheme === 'brutalist';
    const shouldBeDark = settings.darkMode && !isLightTheme ? true : !isLightTheme && settings.darkMode;

    if (shouldBeDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const bg = getComputedStyle(root).getPropertyValue('--surface-bg').trim();
      if (bg) metaTheme.setAttribute('content', bg);
    }
  }, [settings.themePreset, settings.darkMode]);

  return { settings, updateSettings };
}
