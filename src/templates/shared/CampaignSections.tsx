import { ArrowUpRight } from 'lucide-react';
import { localize as t } from '../../data/localized';
import type { Language } from '../../types';
import { TemplatePhoto } from './TemplatePhoto';
import type { PhotoSources } from './photoData';
import type { CampaignChapter, CampaignStory } from './showcaseTypes';

const copy = {
  faq: t('Câu hỏi thường gặp', 'Frequently asked questions', 'よくある質問', '자주 묻는 질문'),
  order: t('Đặt landing page theo mẫu này', 'Order a landing page with this design', 'このデザインで制作を相談', '이 디자인으로 랜딩 페이지 주문'),
};

export function CampaignChapterView({ chapter, id, lang, sources }: {
  chapter: CampaignChapter;
  id: string;
  lang: Language;
  sources?: PhotoSources;
}) {
  const Entries = chapter.layout === 'sequence' ? 'ol' : 'ul';
  return (
    <section className="focus-wrap focus-section campaign-chapter" id={id} tabIndex={-1} data-chapter={chapter.layout} aria-labelledby={`${id}-title`}>
      <div className="campaign-chapter-intro">
        <h2 id={`${id}-title`}>{chapter.title[lang]}</h2>
        <p>{chapter.description[lang]}</p>
      </div>
      <Entries className="campaign-entry-list">
        {chapter.entries.map((entry) => (
          <li key={entry.title.en}>
            {entry.photo && <TemplatePhoto photo={entry.photo} lang={lang} sources={sources} />}
            <div className="campaign-entry-copy">
              <h3>{entry.title[lang]}</h3>
              <p>{entry.description[lang]}</p>
            </div>
          </li>
        ))}
      </Entries>
    </section>
  );
}

export function CampaignFaq({ campaign, lang }: { campaign: CampaignStory; lang: Language }) {
  return (
    <section className="focus-wrap focus-section campaign-faq" id="focus-faq" tabIndex={-1} aria-labelledby="focus-faq-title">
      <h2 id="focus-faq-title">{copy.faq[lang]}</h2>
      <div>
        {campaign.faq.map(({ title, description }) => (
          <details key={title.en}><summary>{title[lang]}</summary><p>{description[lang]}</p></details>
        ))}
      </div>
    </section>
  );
}

export function CampaignBrief({ brief, lang, onOrder }: { brief: CampaignStory['brief']; lang: Language; onOrder?: () => void }) {
  return (
    <div className="campaign-brief">
      <div>
        <h2>{brief.title[lang]}</h2>
        <p>{brief.description[lang]}</p>
        {onOrder && <button type="button" className="focus-primary" onClick={onOrder}>{copy.order[lang]} <ArrowUpRight aria-hidden="true" /></button>}
      </div>
      <ul>
        {brief.checklist.map((item) => <li key={item.en}>{item[lang]}</li>)}
      </ul>
    </div>
  );
}
