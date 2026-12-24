import type { Language, TemplatePhotoId } from '../../types';
import { TEMPLATE_PHOTOS } from './photoData';
import places from './media/places.webp';
import services from './media/services.webp';
import catalog from './media/catalog.webp';
import special from './media/special.webp';

const images = { places, services, catalog, special };

export function TemplatePhoto({ photo, lang, className = '', decorative = false }: {
  photo: TemplatePhotoId;
  lang: Language;
  className?: string;
  decorative?: boolean;
}) {
  const { group, position, alt } = TEMPLATE_PHOTOS[photo];
  return (
    <div
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : alt[lang]}
      className={`template-photo ${className}`}
      style={{ backgroundImage: `url("${images[group]}")`, backgroundPosition: position }}
    />
  );
}
