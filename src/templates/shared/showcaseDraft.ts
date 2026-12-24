import type { CustomizerState } from '../../types';

type ShowcaseDraft = Pick<CustomizerState, 'profileName' | 'profileBio' | 'profileHandle' | 'links'>;

const draftKey = (id: string) => `dotopage:showcase-draft:${id}`;

export function readShowcaseDraft(id: string): ShowcaseDraft {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey(id)) ?? '{}');
    if (!draft || typeof draft !== 'object') return {};
    const string = (value: unknown) => typeof value === 'string' ? value : undefined;
    return {
      profileName: string(draft.profileName),
      profileBio: string(draft.profileBio),
      profileHandle: string(draft.profileHandle),
      links: typeof draft.links === 'object' && draft.links
        ? Object.fromEntries(Object.entries(draft.links).filter(
          (entry): entry is [string, string] => /^[a-z0-9-]+$/.test(entry[0]) && typeof entry[1] === 'string',
        ))
        : undefined,
    };
  } catch { return {}; }
}

export function saveShowcaseDraft(id: string, { profileName, profileBio, profileHandle, links }: ShowcaseDraft) {
  try {
    const key = draftKey(id);
    if (profileName || profileBio || profileHandle || Object.values(links ?? {}).some(Boolean)) {
      localStorage.setItem(key, JSON.stringify({ profileName, profileBio, profileHandle, links }));
    } else {
      localStorage.removeItem(key);
    }
  } catch { /* Storage can be disabled. Editing still works in the current preview. */ }
}
