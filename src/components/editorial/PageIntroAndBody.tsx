import type { Article, Chapter } from '../../types/book';
import type { ArticleArtDirection } from '../../data/articleArtDirection';
import type { ArticleEnrichment } from '../../data/enrichment/types';
import type { ArticleVisualSpec } from '../../data/articleVisuals';
import {
  CirclePortraitPhoto,
  CornerTicks,
  DidYouKnowBanner,
  HeroCaptionPhoto,
  HeroPhotoBand,
  MedallionStrip,
  PolaroidPhoto,
  ProcessFlowStrip,
  QuotePlaque,
  SectionHeading,
  StatStrip,
} from './MagazineBlocks';

export interface EditorialPageContext {
  article: Article;
  chapter: Chapter;
  visual: ArticleVisualSpec;
  enrichment: ArticleEnrichment;
  art: ArticleArtDirection;
  bodySizeClass: string;
  isDarkBookMode: boolean;
}

function splitDropCap(text: string): { first: string; rest: string } {
  const t = text.trim();
  return t ? { first: t.charAt(0), rest: t.slice(1) } : { first: '', rest: '' };
}

function toneFilter(tone: ArticleArtDirection['photoTone']): string {
  switch (tone) {
    case 'sepia':
      return 'sepia-[0.07] contrast-[1.03]';
    case 'cool':
      return 'contrast-[1.04]';
    case 'warm':
      return 'sepia-[0.03] contrast-[1.03]';
    default:
      return 'contrast-[1.02]';
  }
}

/* =====================================================================
   PAGE 1 — TEN DISTINCT, TOPIC-COLORED EDITORIAL OPENINGS
   Every article receives a bespoke color palette and varied visual composition.
   ZERO drawn SVG shapes — 100% real photographs & editorial typography!
   ===================================================================== */
export function renderPage1(ctx: EditorialPageContext) {
  const { article, chapter, visual, enrichment, art, bodySizeClass } = ctx;
  const { palette } = art;
  const sec1 = article.sections[0];
  const p1a = sec1?.paragraphs[0] ?? '';
  const p1b = sec1?.paragraphs[1] ?? '';
  const { first, rest } = splitDropCap(p1a);
  const filter = toneFilter(art.photoTone);
  const figNum = `${article.number}.1`;
  const kicker = `${chapter.title} · Makale ${String(article.number).padStart(2, '0')}`;

  const distinctSecondPhoto =
    visual.secondaryImage && visual.secondaryImage !== visual.heroImage
      ? visual.secondaryImage
      : undefined;

  switch (art.p1) {
    /* 1. Full-Bleed Tinted Poster Photo Opening */
    case 'editorial-poster':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          {visual.heroImage && (
            <HeroPhotoBand
              src={visual.heroImage}
              alt={visual.heroCaption ?? article.title}
              kicker={kicker}
              title={article.title}
              subtitle={article.subtitle}
              palette={palette}
              heightClass="h-[176px] xl:h-[200px]"
              filter={filter}
            />
          )}

          <div className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.primary} size="md" underline>
              {sec1?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 font-display text-[2.2rem] font-bold leading-[0.8]"
                style={{ color: palette.primary }}
              >
                {first}
              </span>
              {rest}
            </p>
            {p1b && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b}
              </p>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-2 shrink-0">
            <StatStrip stats={enrichment.stats} palette={palette} />
            <DidYouKnowBanner
              text={article.didYouKnow[0]}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 2. Bold Colored Header Band + Crisp Rectangular Photo */
    case 'color-band-hero':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="rounded-[6px] px-3.5 py-2.5 shrink-0"
            style={{ backgroundColor: palette.bandBg, color: palette.bandText }}
          >
            <div className="flex items-center justify-between gap-2 text-[7.5px] font-sans font-semibold uppercase tracking-[0.18em] text-white/80">
              <span>{chapter.title}</span>
              <span className="tabular-nums">No. {String(article.number).padStart(2, '0')}</span>
            </div>
            <h1 className="font-display text-[22px] xl:text-[25px] font-bold leading-[1.08] mt-1 text-white text-balance">
              {article.title}
            </h1>
            <p className="font-editorial italic text-[12.2px] leading-[1.26] text-white/90 mt-0.5">
              {article.subtitle}
            </p>
          </header>

          {visual.heroImage && (
            <HeroCaptionPhoto
              src={visual.heroImage}
              alt={visual.heroCaption ?? article.title}
              figNum={figNum}
              caption={visual.heroCaption}
              palette={palette}
              heightClass="h-[138px] xl:h-[158px]"
              filter={filter}
            />
          )}

          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <div className="col-span-8 min-w-0 flex flex-col gap-1.5">
              <SectionHeading accent={palette.primary} size="sm">
                {sec1?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                <span
                  className="float-left mr-1.5 mt-0.5 font-display text-[2.1rem] font-bold leading-[0.8]"
                  style={{ color: palette.primary }}
                >
                  {first}
                </span>
                {rest}
              </p>
              {p1b && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {p1b}
                </p>
              )}
            </div>
            <div className="col-span-4 min-w-0 flex flex-col gap-2">
              <QuotePlaque quote={article.quote} palette={palette} compact />
            </div>
          </div>

          <div className="mt-auto shrink-0">
            <MedallionStrip
              title="Öne Çıkan Başlıklar"
              pins={visual.pins}
              visual={visual}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 3. Circular Real-Photo Portrait Lead Opening */
    case 'circle-portrait-lead':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="text-center pb-1.5 border-b shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.2em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[22.5px] xl:text-[25px] font-bold leading-[1.08] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
            <p
              className="font-editorial italic text-[12.6px] leading-[1.26] mt-0.5"
              style={{ color: palette.mutedInk }}
            >
              {article.subtitle}
            </p>
          </header>

          <div className="grid grid-cols-12 gap-3 items-center shrink-0">
            <div className="col-span-6 flex justify-center">
              {visual.heroImage && (
                <CirclePortraitPhoto
                  src={visual.heroImage}
                  alt={visual.heroCaption ?? article.title}
                  caption={`Şekil ${figNum}. ${visual.heroCaption ?? ''}`}
                  palette={palette}
                  sizeClass="w-[146px] h-[146px] xl:w-[164px] xl:h-[164px]"
                  filter={filter}
                />
              )}
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <QuotePlaque quote={article.quote} palette={palette} compact />
              <div
                className="rounded-[5px] px-2.5 py-2 divide-y"
                style={{
                  backgroundColor: palette.cardBg,
                  border: `1px solid ${palette.cardBorder}`,
                  borderColor: palette.cardBorder,
                }}
              >
                {enrichment.stats.slice(0, 3).map((st, idx) => (
                  <div
                    key={idx}
                    className="py-1 flex items-baseline justify-between gap-2"
                    style={{ borderColor: palette.cardBorder }}
                  >
                    <span className="text-[7.7px] font-sans truncate" style={{ color: palette.mutedInk }}>
                      {st.label}
                    </span>
                    <span
                      className="font-display text-[11px] font-bold tabular-nums shrink-0"
                      style={{ color: palette.primary }}
                    >
                      {st.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.primary} size="md">
              {sec1?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 font-display text-[2.15rem] font-bold leading-[0.8]"
                style={{ color: palette.primary }}
              >
                {first}
              </span>
              {rest}
            </p>
            {p1b && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[0]} palette={palette} />
          </div>
        </article>
      );

    /* 4. Split Banner Right (Title Left, Tall Portrait Right) */
    case 'split-banner-right':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <div className="grid grid-cols-12 gap-3 items-stretch shrink-0">
            <header
              className="col-span-6 rounded-[6px] p-3 flex flex-col justify-between"
              style={{ backgroundColor: palette.bandBg, color: palette.bandText }}
            >
              <p className="text-[7.3px] font-sans font-semibold uppercase tracking-[0.18em] text-white/80">
                {kicker}
              </p>
              <div className="my-2">
                <h1 className="font-display text-[20px] xl:text-[22px] font-bold leading-[1.1] text-white text-balance">
                  {article.title}
                </h1>
                <p className="font-editorial italic text-[11.8px] leading-[1.28] text-white/88 mt-1">
                  {article.subtitle}
                </p>
              </div>
              <p className="text-[7.6px] font-sans text-white/75 tabular-nums">
                {article.readTime} dk okuma · {art.stampLabel}
              </p>
            </header>

            <div className="col-span-6 min-w-0">
              {visual.heroImage && (
                <HeroCaptionPhoto
                  src={visual.heroImage}
                  alt={visual.heroCaption ?? article.title}
                  figNum={figNum}
                  caption={visual.heroCaption}
                  palette={palette}
                  heightClass="h-[150px] xl:h-[168px]"
                  filter={filter}
                  rounded="rounded-[6px]"
                />
              )}
            </div>
          </div>

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.primary} size="md" underline>
              {sec1?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 font-display text-[2.1rem] font-bold leading-[0.8]"
                style={{ color: palette.primary }}
              >
                {first}
              </span>
              {rest}
            </p>
            {p1b && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <MedallionStrip
              title="Temel Bileşenler"
              pins={visual.pins}
              visual={visual}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 5. Illustrated Broadsheet Opening (with registration corner ticks) */
    case 'broadsheet-plate':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2 px-1"
          style={{ color: palette.ink }}
        >
          <CornerTicks palette={palette} className="absolute inset-0 -m-0.5" />

          <header className="text-center px-3 pt-1 shrink-0">
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.22em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[24px] xl:text-[27px] font-bold leading-[1.06] tracking-[-0.015em] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
            <p
              className="font-editorial italic text-[13px] xl:text-[13.5px] leading-[1.26] mt-0.5"
              style={{ color: palette.mutedInk }}
            >
              {article.subtitle}
            </p>
          </header>

          {visual.heroImage && (
            <HeroCaptionPhoto
              src={visual.heroImage}
              alt={visual.heroCaption ?? article.title}
              figNum={figNum}
              caption={visual.heroCaption}
              palette={palette}
              heightClass="h-[138px] xl:h-[158px]"
              filter={filter}
            />
          )}

          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <div className="col-span-8 min-w-0 flex flex-col gap-1.5">
              <SectionHeading accent={palette.primary} size="md">
                {sec1?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                <span
                  className="float-left mr-1.5 mt-0.5 font-display text-[2.15rem] font-bold leading-[0.8]"
                  style={{ color: palette.primary }}
                >
                  {first}
                </span>
                {rest}
              </p>
              {p1b && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {p1b}
                </p>
              )}
            </div>

            <div className="col-span-4 min-w-0 flex flex-col gap-2 pt-0.5">
              {distinctSecondPhoto && (
                <PolaroidPhoto
                  src={distinctSecondPhoto}
                  alt={visual.secondaryCaption ?? article.title}
                  caption={visual.secondaryCaption}
                  palette={palette}
                  tilt="right"
                  heightClass="h-[104px] xl:h-[118px]"
                  filter={filter}
                />
              )}
              <QuotePlaque quote={article.quote} palette={palette} compact />
            </div>
          </div>

          <div className="mt-auto shrink-0">
            <MedallionStrip
              title={
                article.visualKey === 'glassmaking' ? 'Temel Hammaddeler' : 'Temel Kavramlar'
              }
              pins={visual.pins}
              visual={visual}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 6. Asymmetric Split Portrait Opening */
    case 'split-portrait':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="pb-1.5 border-b shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.18em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[22.5px] xl:text-[25px] font-bold leading-[1.08] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
            <p
              className="font-editorial italic text-[12.6px] leading-[1.26] mt-0.5"
              style={{ color: palette.mutedInk }}
            >
              {article.subtitle}
            </p>
          </header>

          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <div className="col-span-7 min-w-0 flex flex-col gap-1.5">
              <SectionHeading accent={palette.primary} size="sm">
                {sec1?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                <span
                  className="float-left mr-1.5 mt-0.5 font-display text-[2.1rem] font-bold leading-[0.8]"
                  style={{ color: palette.primary }}
                >
                  {first}
                </span>
                {rest}
              </p>
              {p1b && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {p1b}
                </p>
              )}
            </div>

            <div className="col-span-5 min-w-0 pt-1">
              {visual.heroImage && (
                <PolaroidPhoto
                  src={visual.heroImage}
                  alt={visual.heroCaption ?? article.title}
                  caption={`Şekil ${figNum}. ${visual.heroCaption ?? ''}`}
                  palette={palette}
                  tilt="right"
                  heightClass="h-[158px] xl:h-[182px]"
                  filter={filter}
                />
              )}
            </div>
          </div>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[0]} palette={palette} />
          </div>
        </article>
      );

    /* 7. Framed Archival Folio Opening */
    case 'archival-frame':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 rounded-[6px] px-3 py-2.5 flex flex-col gap-2"
          style={{
            color: palette.ink,
            border: `1px solid ${palette.cardBorder}`,
            backgroundColor: `${palette.pageBg[0]}`,
          }}
        >
          <header
            className="text-center pb-1.5 border-b shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.2em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[22px] xl:text-[24.5px] font-bold leading-[1.09] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
            <p
              className="font-editorial italic text-[12.4px] leading-[1.26] mt-0.5"
              style={{ color: palette.mutedInk }}
            >
              {article.subtitle}
            </p>
          </header>

          {visual.heroImage && (
            <HeroCaptionPhoto
              src={visual.heroImage}
              alt={visual.heroCaption ?? article.title}
              figNum={figNum}
              caption={visual.heroCaption}
              palette={palette}
              heightClass="h-[132px] xl:h-[154px]"
              filter={filter}
            />
          )}

          <section className="flex flex-col gap-1.5">
            <SectionHeading accent={palette.primary} size="sm">
              {sec1?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 font-display text-[2.1rem] font-bold leading-[0.8]"
                style={{ color: palette.primary }}
              >
                {first}
              </span>
              {rest}
            </p>
            {p1b && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <QuotePlaque quote={article.quote} palette={palette} compact />
          </div>
        </article>
      );

    /* 8. Wide Panorama Lead + Two-Column Intro */
    case 'panorama-lead':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          {visual.heroImage && (
            <HeroCaptionPhoto
              src={visual.heroImage}
              alt={visual.heroCaption ?? article.title}
              figNum={figNum}
              caption={visual.heroCaption}
              palette={palette}
              heightClass="h-[150px] xl:h-[176px]"
              filter={filter}
            />
          )}

          <header
            className="border-b pb-1.5 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.18em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[22.5px] xl:text-[25.5px] font-bold leading-[1.08] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
            <p
              className="font-editorial italic text-[12.5px] leading-[1.26] mt-0.5"
              style={{ color: palette.mutedInk }}
            >
              {article.subtitle}
            </p>
          </header>

          <div className="grid grid-cols-2 gap-3.5 relative">
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
              style={{ backgroundColor: palette.cardBorder }}
            />
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 font-display text-[2.1rem] font-bold leading-[0.8]"
                style={{ color: palette.primary }}
              >
                {first}
              </span>
              {rest}
            </p>
            <div className="flex flex-col gap-1.5">
              <SectionHeading accent={palette.primary} size="sm">
                {sec1?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b || article.quote}
              </p>
            </div>
          </div>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[0]} palette={palette} />
          </div>
        </article>
      );

    /* 9. Left Margin Info Rail + Photo Lead */
    case 'margin-lead':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1.5 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.18em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[22.5px] xl:text-[25.5px] font-bold leading-[1.08] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
          </header>

          <div className="grid grid-cols-12 gap-3 items-stretch shrink-0">
            <aside
              className="col-span-4 rounded-[5px] px-2.5 py-2 flex flex-col justify-between gap-2"
              style={{
                backgroundColor: palette.cardBg,
                border: `1px solid ${palette.cardBorder}`,
              }}
            >
              <p
                className="font-editorial italic text-[11.8px] leading-[1.34]"
                style={{ color: palette.ink }}
              >
                {article.subtitle}
              </p>
              <div
                className="pt-1.5 border-t font-sans"
                style={{ borderColor: palette.cardBorder }}
              >
                <p
                  className="text-[7.2px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: palette.primary }}
                >
                  Konu Alanı
                </p>
                <p className="text-[9.4px] font-bold mt-0.5" style={{ color: palette.ink }}>
                  {art.stampLabel}
                </p>
                <p className="text-[8px] tabular-nums" style={{ color: palette.mutedInk }}>
                  {article.readTime} dk okuma
                </p>
              </div>
            </aside>
            <div className="col-span-8 min-w-0">
              {visual.heroImage && (
                <HeroCaptionPhoto
                  src={visual.heroImage}
                  alt={visual.heroCaption ?? article.title}
                  figNum={figNum}
                  caption={visual.heroCaption}
                  palette={palette}
                  heightClass="h-[132px] xl:h-[152px]"
                  filter={filter}
                />
              )}
            </div>
          </div>

          <section className="flex flex-col gap-1.5">
            <SectionHeading accent={palette.primary} size="sm">
              {sec1?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 font-display text-[2.1rem] font-bold leading-[0.8]"
                style={{ color: palette.primary }}
              >
                {first}
              </span>
              {rest}
            </p>
            {p1b && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <MedallionStrip
              title="Öne Çıkan Kavramlar"
              pins={visual.pins}
              visual={visual}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 10. Centered Monograph Opening */
    case 'monograph-center':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header className="text-center shrink-0">
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.2em] uppercase"
              style={{ color: palette.secondary }}
            >
              {kicker}
            </p>
            <h1
              className="font-display text-[23px] xl:text-[26px] font-bold leading-[1.08] mt-0.5 text-balance"
              style={{ color: palette.primary }}
            >
              {article.title}
            </h1>
            <div
              className="w-12 h-[1.5px] mx-auto my-1.5"
              style={{ backgroundColor: palette.primary }}
            />
            <p
              className="font-editorial italic text-[12.6px] leading-[1.28]"
              style={{ color: palette.mutedInk }}
            >
              {article.subtitle}
            </p>
          </header>

          {visual.heroImage && (
            <div className="w-[92%] mx-auto shrink-0">
              <HeroCaptionPhoto
                src={visual.heroImage}
                alt={visual.heroCaption ?? article.title}
                figNum={figNum}
                caption={visual.heroCaption}
                palette={palette}
                heightClass="h-[138px] xl:h-[160px]"
                filter={filter}
              />
            </div>
          )}

          <section className="flex flex-col gap-1.5">
            <SectionHeading accent={palette.primary} size="sm">
              {sec1?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {p1a}
            </p>
            {p1b && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {p1b}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[0]} palette={palette} />
          </div>
        </article>
      );
  }
}

/* =====================================================================
   PAGE 2 — EIGHT DISTINCT PHOTOGRAPHIC & TYPOGRAPHIC CONTINUATIONS
   Uses real secondary/tertiary photos when available, or crisp focal-cropped
   photographic step strips — ZERO drawn SVG shapes!
   ===================================================================== */
export function renderPage2(ctx: EditorialPageContext) {
  const { article, visual, enrichment, art, bodySizeClass } = ctx;
  const { palette } = art;
  const sec2 = article.sections[1];
  const sec3 = article.sections[2];
  const filter = toneFilter(art.photoTone);
  const figNum = `${article.number}.2`;

  const page1UsedSecondary = art.p1 === 'broadsheet-plate' && Boolean(visual.secondaryImage);
  const page2Photo =
    !page1UsedSecondary && visual.secondaryImage && visual.secondaryImage !== visual.heroImage
      ? { src: visual.secondaryImage, caption: visual.secondaryCaption }
      : visual.tertiaryImage && visual.tertiaryImage !== visual.heroImage
      ? { src: visual.tertiaryImage, caption: visual.tertiaryCaption }
      : undefined;

  const renderPage2Media = (heightClass: string, asPolaroid = false) => {
    if (page2Photo) {
      return asPolaroid ? (
        <PolaroidPhoto
          src={page2Photo.src}
          alt={page2Photo.caption ?? article.title}
          caption={page2Photo.caption}
          palette={palette}
          tilt="left"
          heightClass={heightClass}
          filter={filter}
        />
      ) : (
        <HeroCaptionPhoto
          src={page2Photo.src}
          alt={page2Photo.caption ?? article.title}
          figNum={figNum}
          caption={page2Photo.caption}
          palette={palette}
          heightClass={heightClass}
          filter={filter}
        />
      );
    }

    return (
      <div
        className="rounded-[6px] px-2.5 py-2 shrink-0"
        style={{
          backgroundColor: palette.cardBg,
          border: `1px solid ${palette.cardBorder}`,
        }}
      >
        <p
          className="text-[7.5px] font-sans font-bold uppercase tracking-[0.14em] pb-1 mb-1 border-b"
          style={{ color: palette.primary, borderColor: palette.cardBorder }}
        >
          Özet Veriler
        </p>
        <div className="divide-y" style={{ borderColor: palette.cardBorder }}>
          {enrichment.stats.slice(0, 3).map((st, idx) => (
            <div key={idx} className="py-1 flex items-baseline justify-between gap-2">
              <span className="text-[8px] font-sans truncate" style={{ color: palette.mutedInk }}>
                {st.label}
              </span>
              <span
                className="font-display text-[11px] font-bold tabular-nums shrink-0"
                style={{ color: palette.primary }}
              >
                {st.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  switch (art.p2) {
    /* 1. Illustrated Photo Process Sequence */
    case 'process-sequence':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <div className="grid grid-cols-12 gap-2.5 items-start shrink-0">
            <div className={page2Photo ? 'col-span-7 flex flex-col gap-1.5' : 'col-span-12 flex flex-col gap-1.5'}>
              <SectionHeading accent={palette.primary} size="lg">
                {sec2?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2?.paragraphs[0]}
              </p>
              {sec2?.paragraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {sec2.paragraphs[1]}
                </p>
              )}
            </div>
            {page2Photo && (
              <div className="col-span-5 pt-0.5">
                <PolaroidPhoto
                  src={page2Photo.src}
                  alt={page2Photo.caption ?? article.title}
                  caption={page2Photo.caption}
                  palette={palette}
                  tilt="right"
                  heightClass="h-[96px] xl:h-[112px]"
                  filter={filter}
                />
              </div>
            )}
          </div>

          <ProcessFlowStrip pins={visual.pins} visual={visual} palette={palette} />

          <DidYouKnowBanner text={article.didYouKnow[1]} palette={palette} />

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.secondary} size="md">
              {sec3?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec3?.paragraphs[0]}
            </p>
            {sec3?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3.paragraphs[1]}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <QuotePlaque quote={article.quote} palette={palette} compact />
          </div>
        </article>
      );

    /* 2. Editorial Timeline Rail Spread */
    case 'timeline-spread':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="rounded-[5px] px-3 py-1.5 flex items-center justify-between shrink-0"
            style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
          >
            <SectionHeading accent={palette.primary} size="md">
              {sec2?.heading}
            </SectionHeading>
            <span
              className="text-[7.5px] font-sans font-bold uppercase tracking-[0.16em]"
              style={{ color: palette.secondary }}
            >
              Adım Adım
            </span>
          </header>

          <div className="flex flex-col gap-1.5 shrink-0">
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec2?.paragraphs[0]}
            </p>
            {sec2?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2.paragraphs[1]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 shrink-0">
            {visual.pins.slice(0, 4).map((pin) => (
              <div
                key={pin.number}
                className="rounded-[5px] p-2 flex flex-col gap-0.5"
                style={{
                  backgroundColor: palette.cardBg,
                  border: `1px solid ${palette.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-4 h-4 rounded-full text-white text-[8px] font-sans font-bold flex items-center justify-center shrink-0 tabular-nums"
                    style={{ backgroundColor: palette.primary }}
                  >
                    {pin.number}
                  </span>
                  <span
                    className="text-[8.2px] font-sans font-bold truncate"
                    style={{ color: palette.primary }}
                  >
                    {pin.title}
                  </span>
                </div>
                <p
                  className="book-prose text-[8.5px] leading-[1.34] line-clamp-3"
                  style={{ color: palette.ink }}
                >
                  {pin.text}
                </p>
              </div>
            ))}
          </div>

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.secondary} size="md">
              {sec3?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec3?.paragraphs[0]}
            </p>
          </section>

          <div className="mt-auto shrink-0">
            <StatStrip stats={enrichment.stats} palette={palette} />
          </div>
        </article>
      );

    /* 3. Feature Callout Essay (Dark Tinted Accent Panel + Dual Columns) */
    case 'feature-callout-essay':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.primary} size="lg" underline>
              {sec2?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec2?.paragraphs[0]}
            </p>
            {sec2?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2.paragraphs[1]}
              </p>
            )}
          </section>

          <aside
            className="rounded-[6px] px-3.5 py-2.5 shrink-0"
            style={{ backgroundColor: palette.bandBg, color: palette.bandText }}
          >
            <p className="text-[7.4px] font-sans font-bold uppercase tracking-[0.18em] text-white/80">
              Önemli Bulgu
            </p>
            <p className="font-editorial italic text-[12.2px] leading-[1.32] text-white mt-0.5">
              “{article.didYouKnow[1] ?? article.quote}”
            </p>
          </aside>

          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <div className="col-span-7 flex flex-col gap-1.5">
              <SectionHeading accent={palette.secondary} size="md">
                {sec3?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3?.paragraphs[0]}
              </p>
              {sec3?.paragraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {sec3.paragraphs[1]}
                </p>
              )}
            </div>
            <div className="col-span-5">{renderPage2Media('h-[108px] xl:h-[124px]', true)}</div>
          </div>

          <div className="mt-auto shrink-0">
            <ProcessFlowStrip pins={visual.pins} visual={visual} palette={palette} />
          </div>
        </article>
      );

    /* 4. Classic Two-Column Essay + Photo Strip */
    case 'two-column-essay':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 shrink-0 flex items-baseline justify-between"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.primary} size="lg">
              {sec2?.heading}
            </SectionHeading>
            <span
              className="text-[7.5px] font-sans font-bold uppercase tracking-[0.16em]"
              style={{ color: palette.secondary }}
            >
              Bölüm II
            </span>
          </header>

          <div className="grid grid-cols-2 gap-3.5 relative shrink-0">
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
              style={{ backgroundColor: palette.cardBorder }}
            />
            <div className="flex flex-col gap-1.5">
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2?.paragraphs[0]}
              </p>
              {sec2?.paragraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {sec2.paragraphs[1]}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <SectionHeading accent={palette.secondary} size="sm">
                {sec3?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3?.paragraphs[0]}
              </p>
              {sec3?.paragraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {sec3.paragraphs[1]}
                </p>
              )}
            </div>
          </div>

          <ProcessFlowStrip pins={visual.pins} visual={visual} palette={palette} />

          <div className="mt-auto grid grid-cols-12 gap-3 items-center shrink-0">
            <div className="col-span-6">{renderPage2Media('h-[96px] xl:h-[110px]', true)}</div>
            <div className="col-span-6">
              <DidYouKnowBanner text={article.didYouKnow[1]} palette={palette} />
            </div>
          </div>
        </article>
      );

    /* 5. Visual Plate Commentary */
    case 'plate-commentary':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.primary} size="lg">
              {sec2?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec2?.paragraphs[0]}
            </p>
            {sec2?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2.paragraphs[1]}
              </p>
            )}
          </section>

          <div className="grid grid-cols-12 gap-3 items-center shrink-0">
            <div className="col-span-7">{renderPage2Media('h-[104px] xl:h-[120px]')}</div>
            <div className="col-span-5">
              <QuotePlaque quote={article.quote} palette={palette} compact />
            </div>
          </div>

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.secondary} size="md">
              {sec3?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec3?.paragraphs[0]}
            </p>
            {sec3?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3.paragraphs[1]}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[1]} palette={palette} />
          </div>
        </article>
      );

    /* 6. Ruled Tinted Band Essay */
    case 'ruled-band-essay':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="rounded-[6px] px-3 py-2 shrink-0 flex items-center justify-between gap-2"
            style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
          >
            <div>
              <p
                className="text-[7.4px] font-sans font-bold tracking-[0.18em] uppercase"
                style={{ color: palette.secondary }}
              >
                {art.stampLabel} · Bölüm II
              </p>
              <h2
                className="font-display text-[15px] font-bold leading-tight mt-0.5"
                style={{ color: palette.primary }}
              >
                {sec2?.heading}
              </h2>
            </div>
            <span
              className="font-display text-[20px] font-bold leading-none tabular-nums opacity-35"
              style={{ color: palette.primary }}
            >
              02
            </span>
          </header>

          <div className="flex flex-col gap-1.5 shrink-0">
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec2?.paragraphs[0]}
            </p>
            {sec2?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2.paragraphs[1]}
              </p>
            )}
          </div>

          <section
            className="flex flex-col gap-1.5 border-t pt-2 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.secondary} size="md">
              {sec3?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec3?.paragraphs[0]}
            </p>
            {sec3?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3.paragraphs[1]}
              </p>
            )}
          </section>

          <div className="mt-auto grid grid-cols-12 gap-3 items-end shrink-0">
            <div className="col-span-7">{renderPage2Media('h-[92px] xl:h-[106px]')}</div>
            <div className="col-span-5">
              <DidYouKnowBanner
                title="Kısa Not"
                text={article.didYouKnow[1]}
                palette={palette}
              />
            </div>
          </div>
        </article>
      );

    /* 7. Asymmetric Commentary Essay */
    case 'asymmetric-essay':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <section className="col-span-7 flex flex-col gap-1.5">
              <SectionHeading accent={palette.primary} size="md">
                {sec2?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2?.paragraphs[0]}
              </p>
              {sec2?.paragraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {sec2.paragraphs[1]}
                </p>
              )}
              <div className="pt-1">
                <SectionHeading accent={palette.secondary} size="md">
                  {sec3?.heading}
                </SectionHeading>
              </div>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3?.paragraphs[0]}
              </p>
              {sec3?.paragraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {sec3.paragraphs[1]}
                </p>
              )}
            </section>

            <aside className="col-span-5 flex flex-col gap-2.5 pt-0.5">
              {renderPage2Media('h-[108px] xl:h-[124px]', true)}
              <QuotePlaque quote={article.quote} palette={palette} compact />
            </aside>
          </div>

          <div className="mt-auto shrink-0">
            <MedallionStrip
              title="Ana Unsurlar"
              pins={visual.pins}
              visual={visual}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 8. Editorial Split + Dual Sections */
    case 'editorial-split':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <div className="col-span-7 min-w-0 flex flex-col gap-1.5">
              <SectionHeading accent={palette.primary} size="lg">
                {sec2?.heading}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec2?.paragraphs[0]}
              </p>
            </div>
            <div className="col-span-5">{renderPage2Media('h-[104px] xl:h-[118px]', true)}</div>
          </div>

          {sec2?.paragraphs[1] && (
            <p className={`${bodySizeClass} shrink-0`} style={{ color: palette.ink }}>
              {sec2.paragraphs[1]}
            </p>
          )}

          <ProcessFlowStrip pins={visual.pins} visual={visual} palette={palette} />

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.secondary} size="md">
              {sec3?.heading}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {sec3?.paragraphs[0]}
            </p>
            {sec3?.paragraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {sec3.paragraphs[1]}
              </p>
            )}
          </section>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[1]} palette={palette} />
          </div>
        </article>
      );
  }
}
