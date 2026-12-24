import type { ComponentType, CSSProperties } from 'react';
import type {
  CustomizerState,
  DeviceViewport,
  Language,
  LocalizedText,
  StudioTemplate,
  TemplateDesignStyle,
  ThemeConfig,
} from '../../types';
import type { PhotoSources } from './photoData';

export interface LandingPageProps {
  template: StudioTemplate;
  lang: Language;
  theme: ThemeConfig;
  customizer: CustomizerState;
  viewport?: DeviceViewport;
  photoSources?: PhotoSources;
  onOrder?: () => void;
}

export interface HeroVisualProps {
  template: StudioTemplate;
  lang: Language;
  theme: ThemeConfig;
  activeStyle: TemplateDesignStyle;
  viewport: DeviceViewport;
  accentColor: string;
  surfaceClass: string;
  surfaceInlineStyle: CSSProperties;
}

export interface LandingTemplateModule {
  template: StudioTemplate;
  HeroVisual?: ComponentType<HeroVisualProps>;
  linkFields?: readonly LinkField[];
  profile?: boolean;
  page?: { Component: ComponentType<LandingPageProps>; css: string; title: string };
}

export interface LinkField {
  id: string;
  label: LocalizedText;
  marketplace?: 'tiktok' | 'shopee';
  email?: boolean;
}
