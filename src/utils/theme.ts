export type ColorSchemePreference = 'light' | 'dark' | 'light dark';

const STORAGE_KEY = 'color-scheme';

function getMeta(): HTMLMetaElement {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    meta.content = 'light dark';
    document.head.appendChild(meta);
  }
  return meta;
}

export function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredScheme(): 'light' | 'dark' | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getRenderedScheme(): 'light' | 'dark' {
  return getStoredScheme() ?? getSystemScheme();
}

export function syncMetaFromStorage(): void {
  const stored = getStoredScheme();
  getMeta().content = stored ?? 'light dark';
}

/**
 * Two-state toggle following modern-web-guidance `dark-mode-toggle`:
 * - Target = opposite of currently rendered scheme
 * - If target differs from OS preference -> store literally ('light' or 'dark')
 * - If target matches OS preference -> remove stored override and revert to 'light dark'
 */
export function toggleColorScheme(): 'light' | 'dark' {
  const rendered = getRenderedScheme();
  const target: 'light' | 'dark' = rendered === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();

  try {
    if (target === system) {
      localStorage.removeItem(STORAGE_KEY);
      getMeta().content = 'light dark';
    } else {
      localStorage.setItem(STORAGE_KEY, target);
      getMeta().content = target;
    }
  } catch {
    getMeta().content = target;
  }

  return target;
}
