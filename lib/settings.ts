const SETTINGS_KEY = 'zambia-defence-settings';

export interface AppSettings {
  fontSize: number; // 75, 100, 125, 150
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  soundEnabled: boolean;
}

const defaultSettings: AppSettings = {
  fontSize: 100,
  theme: 'dark',
  reducedMotion: false,
  soundEnabled: true,
};

export function getSettings(): AppSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return { ...defaultSettings, ...JSON.parse(stored) };
    }
  } catch {
    // Ignore
  }
  return defaultSettings;
}

export function saveSettings(settings: Partial<AppSettings>): AppSettings {
  const current = getSettings();
  const updated = { ...current, ...settings };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
  return updated;
}

export function applyFontSize(fontSize: number): void {
  document.documentElement.style.fontSize = `${fontSize}%`;
}

export function applyTheme(theme: 'dark' | 'light'): void {
  document.documentElement.setAttribute('data-theme', theme);
}

export function initSettings(): AppSettings {
  const settings = getSettings();
  applyFontSize(settings.fontSize);
  applyTheme(settings.theme);
  return settings;
}
