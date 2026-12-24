import type { Language, TemplatePhotoId } from '../../types';
import { TEMPLATE_PHOTOS } from './photoData';
import type { PhotoSources } from './photoData';
import places from './media/places.webp';
import services from './media/services.webp';
import catalog from './media/catalog.webp';
import special from './media/special.webp';
import creatorProducts from './media/creator-products.webp';
import creatorPortfolio from './media/creator-portfolio.webp';

import doohExpansion from './media/dooh-expansion.webp';
import peopleExpansion from './media/people-expansion.webp';

import fanRoadshow from './media/fan-roadshow.webp';

const images = { places, services, catalog, special, creatorProducts, creatorPortfolio, doohExpansion, peopleExpansion, fanRoadshow };

export function TemplatePhoto({ photo, lang, className = '', decorative = false, sources }: {
  photo: TemplatePhotoId;
  lang: Language;
  className?: string;
  decorative?: boolean;
  sources?: PhotoSources;
}) {
  const { group, position, alt, size } = TEMPLATE_PHOTOS[photo];
  return (
    <div
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : alt[lang]}
      className={`template-photo ${className}`}
      style={{ backgroundImage: `url("${sources?.[group] ?? images[group]}")`, backgroundPosition: position, backgroundSize: size }}
    />
  );
}
