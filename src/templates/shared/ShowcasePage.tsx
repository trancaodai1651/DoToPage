import type { CSSProperties, MouseEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { localize as t } from '../../data/localized';
import { TemplatePhoto } from './TemplatePhoto';
import type { LandingPageProps, LinkField } from './types';
import type { CampaignStory, ShowcaseContent, ShowcaseItem, ShowcaseSection } from './showcaseTypes';
import { resolveShowcaseLink } from './showcaseLinks';
import { CampaignBrief, CampaignChapterView, CampaignFaq } from './CampaignSections';

const copy = {
  socials: t('Mạng xã hội & liên hệ', 'Social & contact', 'SNS・連絡先', '소셜 및 연락처'),
  stores: t('Gian hàng trên các sàn', 'Shop on marketplaces', '販売ストア', '마켓플레이스 스토어'),
  demo: t('Nội dung và hình ảnh minh họa', 'Sample content and imagery', 'サンプルの内容と画像', '예시 콘텐츠 및 이미지'),
  edit: t('Dùng Tùy biến UI để gắn liên kết thật.', 'Add real destinations in the customizer.', 'カスタマイズでリンク先を設定できます。', '사용자 설정에서 실제 링크를 추가하세요.'),
  affiliate: t('Liên kết tiếp thị có thể mang lại hoa hồng cho người giới thiệu. Kiểm tra giá và điều kiện trên sàn trước khi mua.', 'The creator may earn a commission from affiliate links. Check current prices and terms on the marketplace.', '広告リンク経由の購入で紹介料が発生する場合があります。最新の価格と条件は販売先でご確認ください。', '제휴 링크 구매 시 소개자가 수수료를 받을 수 있습니다. 현재 가격과 조건은 판매처에서 확인하세요.'),
  caseDetails: t('Chi tiết dự án', 'Project details', 'プロジェクトの詳細', '프로젝트 상세'),
  top: t('Về đầu trang', 'Back to top', 'ページ上部へ', '맨 위로'),
  contents: t('Nội dung chiến dịch', 'Campaign contents', 'キャンペーン目次', '캠페인 목차'),
};

function scrollToSection(event: MouseEvent<HTMLElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const link = event.target instanceof Element ? event.target.closest('a[href^="#focus-"]') : null;
  const hash = link?.getAttribute('href');
  const target = hash ? event.currentTarget.querySelector<HTMLElement>(hash) : null;
  if (!target) return;
  event.preventDefault();
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}

export function ShowcasePage({ template, content, lang, theme, customizer, photoSources, campaign, onOrder }: LandingPageProps & {
  content: ShowcaseContent;
  campaign?: CampaignStory;
}) {
  const accent = customizer.accentOverride || template.accentHex;
  const style = customizer.styleOverride || template.designStyle;
  const brand = customizer.brandNameOverride.trim() || template.brandName;
  const hasProfile = Boolean(content.name);
  const name = customizer.profileName?.trim() || content.name;
  const handle = customizer.profileHandle?.trim() || content.handle;
  const description = customizer.profileBio?.trim() || template.heroSubheadline[lang];
  const portrait = content.portrait;
  const cover = portrait || content.intro;
  const hasLinks = Boolean(content.socials?.length || content.marketplaces?.length);
  const itemsId = '#focus-items';
  const contactId = hasLinks ? '#focus-links' : '#focus-steps';
  const cta = content.primarySection === 'steps' && content.steps?.length
    ? { href: '#focus-steps', label: content.stepsTitle?.[lang] ?? content.itemsTitle[lang] }
    : content.primarySection === 'links' && hasLinks
      ? { href: contactId, label: content.marketplaces?.length ? copy.stores[lang] : copy.socials[lang] }
      : { href: itemsId, label: content.itemsTitle[lang] };
  const colors = {
    '--showcase-accent': accent,
    '--showcase-bg': theme.canvasBgCss,
    '--showcase-fg': theme.exportTextColor,
    '--showcase-muted': theme.exportMutedColor,
    '--showcase-border': theme.exportBorderColor,
    '--showcase-card': theme.isDark ? '#172132' : '#fff',
    '--showcase-tint': theme.isDark ? '#243147' : '#edf2f3',
  } as CSSProperties;

  function link(field: LinkField) {
    const href = resolveShowcaseLink(field, customizer.links?.[field.id]);
    return href ? (
      <a key={field.id} className="focus-link" href={href} target={field.email ? undefined : '_blank'} rel="noopener noreferrer">
        {field.label[lang]} <ArrowUpRight aria-hidden="true" />
      </a>
    ) : (
      <span key={field.id} className="focus-link focus-link-sample">{field.label[lang]} <ArrowUpRight aria-hidden="true" /></span>
    );
  }

  function itemFacts(item: ShowcaseItem) {
    return item.facts?.length ? (
      <dl className="focus-item-facts">
        {item.facts.map(({ label, value }) => <div key={label.en}><dt>{label[lang]}</dt><dd>{value[lang]}</dd></div>)}
      </dl>
    ) : null;
  }

  function renderSection(section: ShowcaseSection) {
    if (section === 'links') return hasLinks && (
      <section className="focus-wrap focus-section" id="focus-links" tabIndex={-1} key="links">
        {campaign && <CampaignBrief brief={campaign.brief} lang={lang} onOrder={onOrder} />}
        <div className="focus-link-groups">
          {content.marketplaces?.length ? (
            <div className="focus-link-group"><h2>{copy.stores[lang]}</h2><div>{content.marketplaces.map(link)}</div></div>
          ) : null}
          {content.socials?.length ? (
            <div className="focus-link-group"><h2>{copy.socials[lang]}</h2><div>{content.socials.map(link)}</div></div>
          ) : null}
        </div>
        {!photoSources && templateModuleNeedsLinks(content, customizer.links) && <p className="focus-note">{copy.edit[lang]}</p>}
      </section>
    );

    if (section === 'steps') return content.steps?.length ? (
      <section className="focus-wrap focus-section focus-steps" id="focus-steps" tabIndex={-1} key="steps">
        <h2>{content.stepsTitle?.[lang]}</h2>
        <ol>
          {content.steps.map((step) => (
            <li key={step.title.en}><h3>{step.title[lang]}</h3><p>{step.description[lang]}</p></li>
          ))}
        </ol>
      </section>
    ) : null;

    const display = content.itemsDisplay ?? 'cards';
    const ItemList = display === 'timeline' ? 'ol' : 'div';
    const Item = display === 'timeline' ? 'li' : 'article';
    return (
      <section className="focus-wrap focus-section" id="focus-items" tabIndex={-1} key="items">
        <h2>{content.itemsTitle[lang]}</h2>
        {content.affiliate && <p className="focus-disclosure">{copy.affiliate[lang]}</p>}
        {content.note && <p className="focus-disclosure">{content.note[lang]}</p>}
        {display === 'table' ? (
          <table className="focus-table" aria-label={content.itemsTitle[lang]}>
            <tbody>{content.items.map((item) => (
              <tr key={item.title.en}>
                <th scope="row">{item.title[lang]}<small>{item.meta[lang]}</small></th>
                <td>{item.description[lang]}{itemFacts(item)}{item.links?.length ? <div className="focus-product-links">{item.links.map(link)}</div> : null}</td>
              </tr>
            ))}</tbody>
          </table>
        ) : (
          <ItemList className="focus-items" data-items-display={display}>
            {content.items.map((item) => (
              <Item key={item.title.en} className="focus-card">
                {item.photo && <TemplatePhoto photo={item.photo} lang={lang} sources={photoSources} />}
                <div className="focus-card-copy">
                  <p className="focus-meta">{item.meta[lang]}</p>
                  <h3>{item.title[lang]}</h3>
                  {display === 'details' || (display === 'cards' && template.collection === 'portfolio') ? (
                    <details><summary>{copy.caseDetails[lang]}</summary><p>{item.description[lang]}</p></details>
                  ) : <p>{item.description[lang]}</p>}
                  {itemFacts(item)}
                  {item.links?.length ? <div className="focus-product-links">{item.links.map(link)}</div> : null}
                </div>
              </Item>
            ))}
          </ItemList>
        )}
      </section>
    );
  }

  return (
    <article className="focus-page" lang={lang} data-focus-variant={content.variant} data-focus-style={style} data-campaign={campaign?.cover} style={colors} onClick={scrollToSection}>
      <header className="focus-header" id="focus-top" tabIndex={-1}>
        <div className="focus-wrap focus-nav">
          <a href="#focus-top" className="focus-brand"><span aria-hidden="true" />{brand}</a>
          <nav aria-label={brand}>
            {campaign && <a href="#focus-overview">{campaign.navLabel[lang]}</a>}
            <a href={itemsId}>{content.itemsTitle[lang]}</a>
            {content.steps?.length ? <a href="#focus-steps">{content.stepsTitle?.[lang]}</a> : null}
            {hasLinks && <a href={contactId}>{template.primaryCta[lang]}</a>}
          </nav>
        </div>
      </header>

      <section className="focus-wrap focus-hero">
        <div className="focus-intro">
          <p className="focus-kicker">{template.badge[lang]}</p>
          <h1>{hasProfile ? name : template.heroHeadline[lang]}</h1>
          {hasProfile && <p className="focus-profile-line">{template.heroHeadline[lang]}{handle ? ` · ${handle}` : ''}</p>}
          <p className="focus-intro-description">{description}</p>
          <div className="focus-actions">
            <a href={cta.href} className="focus-primary">{cta.label} <ArrowDown aria-hidden="true" /></a>
            {cta.href !== itemsId ? <a href={itemsId} className="focus-secondary">{content.itemsTitle[lang]} <ArrowRight aria-hidden="true" /></a>
              : hasLinks && <a href={contactId} className="focus-secondary">{template.primaryCta[lang]} <ArrowRight aria-hidden="true" /></a>}
          </div>
        </div>
        {cover && (campaign ? (
          <div className="campaign-visuals">
            <TemplatePhoto photo={cover} lang={lang} className="campaign-main-photo" sources={photoSources} />
            {campaign.photos.map((photo) => <TemplatePhoto key={photo} photo={photo} lang={lang} className="campaign-extra-photo" sources={photoSources} />)}
          </div>
        ) : <TemplatePhoto photo={cover} lang={lang} className={portrait ? 'focus-portrait' : 'focus-cover'} sources={photoSources} />)}
      </section>

      {campaign && (
        <section className="campaign-overview" id="focus-overview" tabIndex={-1} aria-labelledby="focus-overview-title">
          <div className="focus-wrap focus-section">
            <h2 id="focus-overview-title">{campaign.overview.title[lang]}</h2>
            <div>
              <p>{campaign.overview.description[lang]}</p>
              <nav className="campaign-contents" aria-label={copy.contents[lang]}>
                {campaign.before && <a href="#focus-preparation">{campaign.before.title[lang]}</a>}
                {campaign.chapters.map((chapter, index) => (
                  <a key={chapter.title.en} href={`#focus-chapter-${index + 1}`}>{chapter.title[lang]}</a>
                ))}
              </nav>
              <p className="focus-note">{copy.demo[lang]}</p>
            </div>
          </div>
        </section>
      )}

      {content.facts.length > 0 && (
        <dl className="focus-wrap focus-facts">
          {content.facts.map(({ value, label }) => (
            <div key={label[lang]}><dt>{label[lang]}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}

      {campaign?.before && <CampaignChapterView chapter={campaign.before} id="focus-preparation" lang={lang} sources={photoSources} />}
      {(content.sectionOrder ?? ['links', 'items', 'steps']).filter((section) => !campaign || section !== 'links').map(renderSection)}
      {campaign && <>
        {campaign.chapters.map((chapter, index) => <CampaignChapterView key={chapter.title.en} chapter={chapter} id={`focus-chapter-${index + 1}`} lang={lang} sources={photoSources} />)}
        <CampaignFaq campaign={campaign} lang={lang} />
        {renderSection('links')}
      </>}

      <footer className="focus-wrap focus-footer">
        <strong>{brand}</strong><span>{copy.demo[lang]}</span>
        {content.source && <a href={content.source.href} target="_blank" rel="noopener noreferrer">{content.source.label[lang]} <ArrowUpRight aria-hidden="true" /></a>}
        <a href="#focus-top">{copy.top[lang]}</a>
      </footer>
    </article>
  );
}

function templateModuleNeedsLinks(content: ShowcaseContent, links: Record<string, string> | undefined) {
  return [...(content.socials ?? []), ...(content.marketplaces ?? []), ...content.items.flatMap((item) => item.links ?? [])]
    .some((field) => !resolveShowcaseLink(field, links?.[field.id]));
}
