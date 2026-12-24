import type { ComponentType, CSSProperties } from 'react';
import type {
  CustomizerState,
  DeviceViewport,
  Language,
  StudioTemplate,
  TemplateDesignStyle,
  ThemeConfig,
} from '../../types';

export interface LandingPageProps {
  template: StudioTemplate;
  lang: Language;
  theme: ThemeConfig;
  customizer: CustomizerState;
  viewport?: DeviceViewport;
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
  Thumbnail?: ComponentType<Pick<LandingPageProps, 'template' | 'lang'>>;
  page?: { Component: ComponentType<LandingPageProps>; css: string; title: string };
}
