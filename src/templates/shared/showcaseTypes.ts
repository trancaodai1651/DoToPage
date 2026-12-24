import type { LocalizedText, StudioTemplate, TemplatePhotoId } from '../../types';
import type { LinkField } from './types';

export type ShowcaseVariant =
  | 'link-hub' | 'creator-split'
  | 'store-grid' | 'store-list' | 'affiliate-guide' | 'affiliate-compare'
  | 'photo-grid' | 'case-study' | 'editorial-projects' | 'work-reel'
  | 'media-network' | 'media-night' | 'media-case' | 'media-planning';

export interface ShowcaseItem {
  title: LocalizedText;
  description: LocalizedText;
  meta: LocalizedText;
  photo?: TemplatePhotoId;
  links?: readonly LinkField[];
}

export interface ShowcaseContent {
  variant: ShowcaseVariant;
  name?: string;
  handle?: string;
  portrait?: TemplatePhotoId;
  intro?: TemplatePhotoId;
  facts: StudioTemplate['metrics'];
  itemsTitle: LocalizedText;
  items: ShowcaseItem[];
  stepsTitle?: LocalizedText;
  steps?: { title: LocalizedText; description: LocalizedText }[];
  socials?: readonly LinkField[];
  marketplaces?: readonly LinkField[];
  affiliate?: boolean;
}
