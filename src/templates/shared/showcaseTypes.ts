import type { LocalizedText, StudioTemplate, TemplatePhotoId } from '../../types';
import type { LinkField } from './types';

export type ShowcaseVariant =
  | 'link-hub' | 'creator-split'
  | 'store-grid' | 'store-list' | 'affiliate-guide' | 'affiliate-compare'
  | 'photo-grid' | 'case-study' | 'editorial-projects' | 'work-reel'
  | 'media-network' | 'media-night' | 'media-case' | 'media-planning'
  | 'fan-birthday' | 'vehicle-route' | 'brand-brief' | 'venue-directory' | 'market-compare'
  | 'launch-sequence' | 'proof-ledger' | 'city-network' | 'fan-checkin'
  | 'fan-hub' | 'comeback-edition' | 'bus-atlas' | 'car-lookbook'
  | 'live-sale' | 'shop-bundles' | 'affiliate-checklist' | 'editor-picks' | 'seller-story'
  | 'property-casebook' | 'beauty-editorial' | 'maker-journal' | 'teacher-curriculum' | 'baker-commission';

export interface ShowcaseItem {
  title: LocalizedText;
  description: LocalizedText;
  meta: LocalizedText;
  photo?: TemplatePhotoId;
  links?: readonly LinkField[];
  facts?: { label: LocalizedText; value: LocalizedText }[];
}

export type ShowcaseSection = 'items' | 'steps' | 'links';

export interface CampaignEntry {
  title: LocalizedText;
  description: LocalizedText;
  photo?: TemplatePhotoId;
}

export interface CampaignChapter {
  title: LocalizedText;
  description: LocalizedText;
  layout: 'grid' | 'feature' | 'sequence' | 'ledger';
  entries: readonly CampaignEntry[];
}

export interface CampaignStory {
  cover: NonNullable<StudioTemplate['campaignPreview']>['cover'];
  photos: readonly [TemplatePhotoId, TemplatePhotoId];
  navLabel: LocalizedText;
  overview: { title: LocalizedText; description: LocalizedText };
  before?: CampaignChapter;
  chapters: readonly CampaignChapter[];
  faq: readonly CampaignEntry[];
  brief: { title: LocalizedText; description: LocalizedText; checklist: readonly LocalizedText[] };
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
  sectionOrder?: readonly ShowcaseSection[];
  itemsDisplay?: 'cards' | 'rows' | 'table' | 'timeline' | 'details';
  primarySection?: ShowcaseSection;
  note?: LocalizedText;
  source?: { label: LocalizedText; href: string };
}
