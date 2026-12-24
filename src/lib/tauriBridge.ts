import type { RuntimeInfo } from '../types';

declare global {
  interface Window {
    __TAURI_INTERNALS__?: unknown;
  }
}

export function isTauriRuntime(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

export async function getRuntimeInfo(): Promise<RuntimeInfo> {
  if (isTauriRuntime()) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<RuntimeInfo>('get_runtime_info');
    } catch {
      // Fallback below
    }
  }
  return {
    isTauri: false,
    os: typeof navigator !== 'undefined' ? navigator.platform || 'web' : 'web',
    arch: 'browser',
    appVersion: '2.1.0',
    exportsDir: 'Browser Downloads',
  };
}

export async function exportHtmlFile(
  filename: string,
  html: string
): Promise<{ mode: 'tauri' | 'web'; location: string }> {
  if (isTauriRuntime()) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const res = await invoke<{ savedPath: string; bytesWritten: number }>(
        'export_landing_html',
        { filename, html }
      );
      return { mode: 'tauri', location: res.savedPath };
    } catch {
      // Fall back to browser download
    }
  }

  const safeName = filename.endsWith('.html') ? filename : `${filename}.html`;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return { mode: 'web', location: safeName };
}

const STORAGE_KEY = 'dotopage_favorites_v2';

export async function saveFavorites(favorites: string[]): Promise<void> {
  const json = JSON.stringify({ favorites });
  try {
    localStorage.setItem(STORAGE_KEY, json);
  } catch {
    // Ignore storage quota errors
  }
  if (isTauriRuntime()) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('save_custom_collection', { jsonData: json });
    } catch {
      // Already saved in localStorage
    }
  }
}

export async function loadFavorites(): Promise<string[]> {
  if (isTauriRuntime()) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const raw = await invoke<string | null>('load_custom_collection');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.favorites)) {
          return parsed.favorites;
        }
      }
    } catch {
      // Fall back to localStorage
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed.favorites) ? parsed.favorites : [];
    }
  } catch {
    // Ignore parse errors
  }

  return [];
}
