import type { LocalizedText } from '../types';

export function localize(vi: string, en: string, ja: string, ko: string): LocalizedText {
  return { vi, en, ja, ko };
}
