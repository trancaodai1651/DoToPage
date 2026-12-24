import type { StudioTemplate } from '../types';
import { TEMPLATES_CANVA_DOOH } from './templatesCanvaDooh';
import { TEMPLATES_CORE } from './templatesCore';
import { TEMPLATES_MORE } from './templatesMore';
import { TEMPLATES_EXTRA_1 } from './templatesExtra1';
import { TEMPLATES_EXTRA_2 } from './templatesExtra2';

// Balanced gallery showcase: Canva DOOH/LED/Roadshow flagships + diverse non-glass UI styles leading!
export const STUDIO_TEMPLATES: StudioTemplate[] = [
  ...TEMPLATES_CANVA_DOOH,
  ...TEMPLATES_MORE.filter((t) => t.id === 'forma-creative-agency'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'medipulse-healthcare'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'nexusflow-saas-ai'),
  ...TEMPLATES_EXTRA_1.filter((t) => t.id === 'voltura-ev-motors'),
  ...TEMPLATES_EXTRA_1.filter((t) => t.id === 'heliogrid-solar'),
  ...TEMPLATES_EXTRA_2.filter((t) => t.id === 'monocraft-portfolio'),
  ...TEMPLATES_MORE.filter((t) => t.id === 'kodo-edtech-academy'),
  ...TEMPLATES_EXTRA_1.filter((t) => t.id === 'synthconf-events'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'atelier-noir-ecommerce'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'auraglass-spatial-ai'),
  ...TEMPLATES_EXTRA_2.filter((t) => t.id === 'velvet-botanica-spa'),
  ...TEMPLATES_EXTRA_1.filter((t) => t.id === 'cargopulse-logistics'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'aurelia-real-estate'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'prismglass-wealth'),
  ...TEMPLATES_EXTRA_2.filter((t) => t.id === 'popdrop-streetwear'),
  ...TEMPLATES_MORE.filter((t) => t.id === 'sora-artisan-restaurant'),
  ...TEMPLATES_EXTRA_1.filter((t) => t.id === 'valkyrie-gaming-esports'),
  ...TEMPLATES_EXTRA_1.filter((t) => t.id === 'pawcloud-petcare'),
  ...TEMPLATES_EXTRA_2.filter((t) => t.id === 'sentinelzero-cyber'),
  ...TEMPLATES_MORE.filter((t) => t.id === 'horizon-travel-expeditions'),
  ...TEMPLATES_EXTRA_2.filter((t) => t.id === 'soundwave-media-creator'),
  ...TEMPLATES_MORE.filter((t) => t.id === 'kinetix-fitness-wellness'),
  ...TEMPLATES_CORE.filter((t) => t.id === 'vaultbridge-fintech'),
  ...TEMPLATES_MORE.filter((t) => t.id === 'lexguard-legal-corporate'),
];
