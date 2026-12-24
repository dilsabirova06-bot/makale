import type { Article } from '../../types/book';
import type { ArticleVisualSpec } from '../../data/articleVisuals';
import type { EditorialPageContext } from './PageIntroAndBody';
import {
  CirclePortraitPhoto,
  ConclusionCard,
  CornerTicks,
  DidYouKnowBanner,
  HeroCaptionPhoto,
  MedallionStrip,
  ProcessFlowStrip,
  QuotePlaque,
  SectionHeading,
  StatStrip,
} from './MagazineBlocks';

interface Page3Props extends EditorialPageContext {
  activePin: number;
  onSelectPin: (num: number) => void;
}

interface Page4Props extends EditorialPageContext {
  nextArticle: Article | null;
  nextVisual: ArticleVisualSpec | null;
  onNextArticle: (id: string) => void;
}

/* =====================================================================
   PAGE 3 — SIX DISTINCT REAL-PHOTO & DATA ANALYSIS PLATES
   ZERO drawn SVG shape diagrams! Every visual plate showcases verified
   real photographs, focal crops, interactive step cards, and crisp tables.
   ===================================================================== */
export function renderPage3(props: Page3Props) {
  const { article, visual, enrichment, art, bodySizeClass, activePin, onSelectPin } = props;
  const { palette } = art;
  const figNum = `${article.number}.3`;

  // Prefer tertiary or secondary distinct photo on Page 3 so spreads stay visually fresh
  const page3PhotoSrc =
    visual.tertiaryImage ?? visual.secondaryImage ?? visual.heroImage;
  const page3Caption =
    visual.tertiaryImage
      ? visual.tertiaryCaption
      : visual.secondaryImage
      ? visual.secondaryCaption
      : visual.heroCaption;

  switch (art.p3) {
    /* 1. Large Real-Photo Study Plate + Structured Key Measurements */
    case 'photo-study-plate':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="flex items-baseline justify-between gap-2 border-b pb-1 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.primary} size="lg">
              {enrichment.deepHeading}
            </SectionHeading>
            <span
              className="text-[7.5px] font-sans font-bold tracking-[0.16em] uppercase shrink-0"
              style={{ color: palette.secondary }}
            >
              Bölüm III
            </span>
          </header>

          {page3PhotoSrc && (
            <HeroCaptionPhoto
              src={page3PhotoSrc}
              alt={page3Caption ?? article.title}
              figNum={figNum}
              caption={page3Caption ?? visual.infographicTitle}
              palette={palette}
              heightClass="h-[130px] xl:h-[148px]"
            />
          )}

          <div className="flex flex-col gap-1.5">
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.deepParagraphs[0]}
            </p>
            {enrichment.deepParagraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.deepParagraphs[1]}
              </p>
            )}
          </div>

          <section
            className="rounded-[6px] px-3 py-2 shrink-0"
            style={{
              backgroundColor: palette.cardBg,
              border: `1px solid ${palette.cardBorder}`,
            }}
          >
            <p
              className="text-[7.7px] font-sans font-bold uppercase tracking-[0.15em] mb-1"
              style={{ color: palette.primary }}
            >
              Temel Ölçümler ve Bulgular
            </p>
            <div className="grid grid-cols-2 gap-x-4">
              {enrichment.stats.map((st, idx) => (
                <div
                  key={idx}
                  className="flex items-baseline justify-between gap-2 py-1 border-b border-dotted last:border-b-0"
                  style={{ borderColor: palette.cardBorder }}
                >
                  <span className="text-[8.4px] font-sans" style={{ color: palette.mutedInk }}>
                    {st.label}
                  </span>
                  <span
                    className="font-display text-[12px] font-bold tabular-nums shrink-0"
                    style={{ color: palette.primary }}
                  >
                    {st.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner
              title="Bilimsel Not"
              text={article.didYouKnow[1]}
              palette={palette}
            />
          </div>
        </article>
      );

    /* 2. Interactive Photo-Step Process Strip + Concept Cards */
    case 'data-ledger':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.4px] font-sans font-bold tracking-[0.18em] uppercase"
              style={{ color: palette.secondary }}
            >
              Bölüm III · Kavramsal İnceleme
            </p>
            <div className="mt-0.5">
              <SectionHeading accent={palette.primary} size="lg">
                {enrichment.deepHeading}
              </SectionHeading>
            </div>
          </header>

          <div className="flex flex-col gap-1.5 shrink-0">
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.deepParagraphs[0]}
            </p>
            {enrichment.deepParagraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.deepParagraphs[1]}
              </p>
            )}
          </div>

          <ProcessFlowStrip
            pins={visual.pins}
            visual={visual}
            palette={palette}
            activePin={activePin}
            onSelectPin={onSelectPin}
          />

          <div className="grid grid-cols-2 gap-2 shrink-0">
            {visual.pins.slice(0, 4).map((pin) => {
              const selected = activePin === pin.number;
              return (
                <button
                  key={pin.number}
                  type="button"
                  onClick={() => onSelectPin(pin.number)}
                  className="text-left p-2 rounded-[6px] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? palette.tintMid : palette.cardBg,
                    border: `1px solid ${selected ? palette.primary : palette.cardBorder}`,
                  }}
                >
                  <p
                    className="text-[7.9px] font-sans font-bold uppercase tracking-[0.1em] tabular-nums"
                    style={{ color: palette.primary }}
                  >
                    {String(pin.number).padStart(2, '0')} · {pin.title}
                  </p>
                  <p
                    className="book-prose text-[8.7px] leading-[1.35] mt-0.5"
                    style={{ color: palette.ink }}
                  >
                    {pin.text}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-auto shrink-0">
            <StatStrip stats={enrichment.stats} palette={palette} />
          </div>
        </article>
      );

    /* 3. Asymmetric Prose + Margin Data Rail & Real Photo Inset */
    case 'margin-analysis':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.18em] uppercase"
              style={{ color: palette.secondary }}
            >
              {art.stampLabel} · Bilimsel Analiz
            </p>
            <div className="mt-0.5">
              <SectionHeading accent={palette.primary} size="lg">
                {enrichment.deepHeading}
              </SectionHeading>
            </div>
          </header>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-7 min-w-0 flex flex-col gap-2">
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.deepParagraphs[0]}
              </p>
              {enrichment.deepParagraphs[1] && (
                <p className={bodySizeClass} style={{ color: palette.ink }}>
                  {enrichment.deepParagraphs[1]}
                </p>
              )}
              <div className="mt-auto">
                <DidYouKnowBanner
                  title="Temel İlke"
                  text={article.didYouKnow[1]}
                  palette={palette}
                />
              </div>
            </div>

            <aside className="col-span-5 min-w-0 flex flex-col justify-between gap-2">
              <div
                className="rounded-[6px] px-2.5 py-2 space-y-1.5"
                style={{
                  backgroundColor: palette.cardBg,
                  border: `1px solid ${palette.cardBorder}`,
                }}
              >
                <p
                  className="text-[7.5px] font-sans font-bold tracking-[0.15em] uppercase"
                  style={{ color: palette.primary }}
                >
                  Sayısal Veriler
                </p>
                {enrichment.stats.map((st, idx) => (
                  <div
                    key={idx}
                    className="border-b pb-1 last:border-b-0 last:pb-0"
                    style={{ borderColor: palette.cardBorder }}
                  >
                    <p
                      className="font-display text-[13.5px] font-bold tabular-nums leading-tight"
                      style={{ color: idx % 2 === 0 ? palette.primary : palette.secondary }}
                    >
                      {st.value}
                    </p>
                    <p
                      className="text-[7.8px] font-sans leading-tight mt-0.5"
                      style={{ color: palette.mutedInk }}
                    >
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
              {page3PhotoSrc && (
                <figure
                  className="rounded-[6px] overflow-hidden"
                  style={{ border: `1px solid ${palette.cardBorder}` }}
                >
                  <img
                    src={page3PhotoSrc}
                    alt={page3Caption ?? article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-[98px] object-cover object-center scale-[1.15]"
                  />
                  <figcaption
                    className="px-2 py-1 text-[7.3px] font-sans text-center truncate"
                    style={{ backgroundColor: palette.cardBg, color: palette.mutedInk }}
                  >
                    Şekil {figNum} · Detay görünüm
                  </figcaption>
                </figure>
              )}
            </aside>
          </div>
        </article>
      );

    /* 4. Two-Column Comparative Data Table + Accent Photo Strip */
    case 'comparative-table':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="text-center border-b pb-1.5 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.2em] uppercase"
              style={{ color: palette.secondary }}
            >
              Bölüm III · Yapı ve Bulgular
            </p>
            <h2
              className="font-display text-[16px] font-bold mt-0.5"
              style={{ color: palette.primary }}
            >
              {enrichment.deepHeading}
            </h2>
          </header>

          <div className="grid grid-cols-2 gap-3.5 relative shrink-0">
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
              style={{ backgroundColor: palette.cardBorder }}
            />
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.deepParagraphs[0]}
            </p>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.deepParagraphs[1] || article.didYouKnow[1]}
            </p>
          </div>

          {page3PhotoSrc && (
            <HeroCaptionPhoto
              src={page3PhotoSrc}
              alt={page3Caption ?? article.title}
              figNum={figNum}
              caption={visual.infographicSubtitle}
              palette={palette}
              heightClass="h-[112px] xl:h-[126px]"
            />
          )}

          <div
            className="rounded-[6px] px-3 py-1.5 shrink-0"
            style={{
              backgroundColor: palette.cardBg,
              border: `1px solid ${palette.cardBorder}`,
            }}
          >
            <table className="w-full border-collapse text-[8.8px] font-sans">
              <thead>
                <tr
                  className="border-b text-left text-[7.5px] uppercase tracking-[0.12em]"
                  style={{ borderColor: palette.cardBorder, color: palette.primary }}
                >
                  <th className="py-1 font-bold">Gösterge</th>
                  <th className="py-1 font-bold text-right">Değer</th>
                </tr>
              </thead>
              <tbody>
                {enrichment.stats.map((st, idx) => (
                  <tr
                    key={idx}
                    className="border-b last:border-b-0"
                    style={{ borderColor: `${palette.cardBorder}` }}
                  >
                    <td className="py-1.5" style={{ color: palette.ink }}>
                      {st.label}
                    </td>
                    <td
                      className="py-1.5 text-right font-display font-bold tabular-nums"
                      style={{ color: palette.primary }}
                    >
                      {st.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-auto shrink-0">
            <QuotePlaque quote={article.quote} palette={palette} compact />
          </div>
        </article>
      );

    /* 5. Centered Circular Real Photo Flanked by Balanced Data Pairs */
    case 'centered-photo-study':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="text-center border-b pb-1 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.5px] font-sans font-bold tracking-[0.2em] uppercase"
              style={{ color: palette.secondary }}
            >
              Bölüm III · Yakından İnceleme
            </p>
            <h2
              className="font-display text-[16px] font-bold mt-0.5"
              style={{ color: palette.primary }}
            >
              {enrichment.deepHeading}
            </h2>
          </header>

          <div className="grid grid-cols-12 items-center gap-2 shrink-0 py-1">
            <div className="col-span-3 flex flex-col gap-2 text-right">
              {enrichment.stats.slice(0, 2).map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-[5px] px-2 py-1.5"
                  style={{
                    backgroundColor: palette.cardBg,
                    border: `1px solid ${palette.cardBorder}`,
                  }}
                >
                  <p
                    className="font-display text-[12px] font-bold tabular-nums"
                    style={{ color: palette.primary }}
                  >
                    {st.value}
                  </p>
                  <p
                    className="text-[7.4px] font-sans leading-tight"
                    style={{ color: palette.mutedInk }}
                  >
                    {st.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="col-span-6 flex justify-center">
              {page3PhotoSrc && (
                <CirclePortraitPhoto
                  src={page3PhotoSrc}
                  alt={page3Caption ?? article.title}
                  caption={`Şekil ${figNum} · ${visual.infographicTitle}`}
                  palette={palette}
                  sizeClass="w-[126px] h-[126px] xl:w-[144px] xl:h-[144px]"
                />
              )}
            </div>

            <div className="col-span-3 flex flex-col gap-2 text-left">
              {enrichment.stats.slice(2, 4).map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-[5px] px-2 py-1.5"
                  style={{
                    backgroundColor: palette.cardBg,
                    border: `1px solid ${palette.cardBorder}`,
                  }}
                >
                  <p
                    className="font-display text-[12px] font-bold tabular-nums"
                    style={{ color: palette.secondary }}
                  >
                    {st.value}
                  </p>
                  <p
                    className="text-[7.4px] font-sans leading-tight"
                    style={{ color: palette.mutedInk }}
                  >
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.deepParagraphs[0]}
            </p>
            {enrichment.deepParagraphs[1] && (
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.deepParagraphs[1]}
              </p>
            )}
          </div>

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner text={article.didYouKnow[1]} palette={palette} />
          </div>
        </article>
      );

    /* 6. Real-Photo Medallion Index & Scholarly Notes */
    case 'scholarly-notes':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 flex items-baseline justify-between gap-2 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.primary} size="lg">
              {enrichment.deepHeading}
            </SectionHeading>
            <span
              className="text-[7.5px] font-sans font-bold tracking-[0.16em] uppercase shrink-0"
              style={{ color: palette.secondary }}
            >
              Bölüm III
            </span>
          </header>

          <p className={bodySizeClass} style={{ color: palette.ink }}>
            {enrichment.deepParagraphs[0]}
          </p>

          <MedallionStrip
            title="Temel Bileşenler ve Aşamalar"
            pins={visual.pins}
            visual={visual}
            palette={palette}
          />

          <div className="grid grid-cols-2 gap-2.5 shrink-0">
            {visual.pins.slice(0, 4).map((pin) => (
              <div
                key={pin.number}
                className="rounded-[5px] p-2"
                style={{
                  backgroundColor: `${palette.cardBg}B0`,
                  border: `1px solid ${palette.cardBorder}`,
                }}
              >
                <p
                  className="text-[7.9px] font-sans font-bold uppercase tracking-[0.1em]"
                  style={{ color: palette.primary }}
                >
                  {pin.number}. {pin.title}
                </p>
                <p
                  className="book-prose text-[8.8px] leading-[1.36] mt-0.5"
                  style={{ color: palette.ink }}
                >
                  {pin.text}
                </p>
              </div>
            ))}
          </div>

          {enrichment.deepParagraphs[1] && (
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.deepParagraphs[1]}
            </p>
          )}

          <div className="mt-auto shrink-0">
            <DidYouKnowBanner
              title="Ek Açıklama"
              text={article.didYouKnow[1]}
              palette={palette}
            />
          </div>
        </article>
      );
  }
}

/* =====================================================================
   PAGE 4 — SIX DISTINCT CONCLUDING COMPOSITIONS
   Every closing page uses the article's unique color palette, varied
   headers, clean editorial typography, and topic-colored Sonuç cards.
   ===================================================================== */
export function renderPage4(props: Page4Props) {
  const { article, enrichment, art, bodySizeClass, nextArticle, onNextArticle } = props;
  const { palette } = art;

  switch (art.p4) {
    /* 1. Dual Side-Essay + Observation Banner + Sonuç Card */
    case 'dual-essay-wrap':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 shrink-0 flex items-baseline justify-between gap-2"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.primary} size="lg">
              Derin Notlar ve Gözlem
            </SectionHeading>
            <span
              className="text-[7.6px] font-sans font-bold uppercase tracking-[0.16em] shrink-0"
              style={{ color: palette.secondary }}
            >
              Bölüm IV
            </span>
          </header>

          <div className="grid grid-cols-2 gap-3.5 relative shrink-0">
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
              style={{ backgroundColor: palette.cardBorder }}
            />
            <section className="flex flex-col gap-1">
              <SectionHeading accent={palette.primary} size="sm">
                {enrichment.sideArticle.title}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.sideArticle.body}
              </p>
            </section>
            <section className="flex flex-col gap-1">
              <SectionHeading accent={palette.secondary} size="sm">
                {enrichment.secondSideArticle.title}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.secondSideArticle.body}
              </p>
            </section>
          </div>

          <DidYouKnowBanner
            title="Doğada ve Gündelik Yaşamda Gözlem"
            text={enrichment.observationTip}
            palette={palette}
          />

          <section className="shrink-0">
            <p
              className="text-[7.7px] font-sans font-bold uppercase tracking-[0.16em] mb-1"
              style={{ color: palette.primary }}
            >
              Bu Makaleden Akılda Kalanlar
            </p>
            <ol className="space-y-1 book-prose text-[9.1px] leading-[1.39]">
              {article.didYouKnow.map((d, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 border-b border-dotted pb-1 last:border-b-0"
                  style={{ borderColor: palette.cardBorder }}
                >
                  <span
                    className="font-display font-bold shrink-0 tabular-nums"
                    style={{ color: palette.primary }}
                  >
                    {i + 1}.
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-auto shrink-0">
            <ConclusionCard
              title="Sonuç"
              text={article.quote}
              palette={palette}
              nextArticle={nextArticle}
              onNextArticle={onNextArticle}
            />
          </div>
        </article>
      );

    /* 2. Bold Colored Header Band + Dark Contrast Sonuç Card */
    case 'tinted-banner-wrap':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="rounded-[6px] px-3.5 py-2 shrink-0 flex items-center justify-between gap-2"
            style={{ backgroundColor: palette.bandBg, color: palette.bandText }}
          >
            <div>
              <p className="text-[7.3px] font-sans font-semibold uppercase tracking-[0.18em] text-white/80">
                Bölüm IV · Tamamlayıcı Bakış
              </p>
              <h2 className="font-display text-[15.5px] font-bold text-white leading-tight mt-0.5">
                Gözlemler ve Çıkarımlar
              </h2>
            </div>
            <span className="font-display text-[18px] font-bold text-white/40 tabular-nums">
              {String(article.number).padStart(2, '0')}
            </span>
          </header>

          <section className="flex flex-col gap-1.5 shrink-0">
            <SectionHeading accent={palette.primary} size="sm">
              {enrichment.sideArticle.title}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.sideArticle.body}
            </p>
          </section>

          <section
            className="flex flex-col gap-1.5 pt-1.5 border-t shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.secondary} size="sm">
              {enrichment.secondSideArticle.title}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.secondSideArticle.body}
            </p>
          </section>

          <DidYouKnowBanner
            title="Pratik Gözlem"
            text={enrichment.observationTip}
            palette={palette}
          />

          <div className="mt-auto shrink-0">
            <ConclusionCard
              title="Sonuç"
              text={article.quote}
              palette={palette}
              nextArticle={nextArticle}
              onNextArticle={onNextArticle}
              dark
            />
          </div>
        </article>
      );

    /* 3. Framed Folio Closing with Corner Ticks */
    case 'ruled-folio-wrap':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 rounded-[6px] px-3 py-2.5 flex flex-col gap-2"
          style={{
            color: palette.ink,
            border: `1px solid ${palette.cardBorder}`,
          }}
        >
          <CornerTicks palette={palette} className="absolute inset-0" />

          <header
            className="text-center border-b pb-1.5 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <p
              className="text-[7.4px] font-sans font-bold tracking-[0.2em] uppercase"
              style={{ color: palette.secondary }}
            >
              Bölüm IV · Tamamlayıcı İnceleme
            </p>
            <h2
              className="font-display text-[16px] font-bold mt-0.5"
              style={{ color: palette.primary }}
            >
              Ek Okumalar ve Özet
            </h2>
          </header>

          <section className="flex flex-col gap-1 shrink-0">
            <SectionHeading accent={palette.primary} size="sm">
              {enrichment.sideArticle.title}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.sideArticle.body}
            </p>
          </section>

          <section
            className="flex flex-col gap-1 border-t pt-1.5 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.secondary} size="sm">
              {enrichment.secondSideArticle.title}
            </SectionHeading>
            <p className={bodySizeClass} style={{ color: palette.ink }}>
              {enrichment.secondSideArticle.body}
            </p>
          </section>

          <DidYouKnowBanner
            title="Gözlem Önerisi"
            text={enrichment.observationTip}
            palette={palette}
          />

          <section className="shrink-0">
            <ol className="space-y-1 book-prose text-[9px] leading-[1.36]">
              {article.didYouKnow.slice(0, 3).map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="font-display font-bold tabular-nums shrink-0"
                    style={{ color: palette.primary }}
                  >
                    0{i + 1}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-auto shrink-0">
            <ConclusionCard
              title="Sonuç"
              text={article.quote}
              palette={palette}
              nextArticle={nextArticle}
              onNextArticle={onNextArticle}
            />
          </div>
        </article>
      );

    /* 4. Editorial Index Grid Wrap */
    case 'editorial-index-wrap':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.primary} size="lg">
              Öne Çıkan Notlar Dizini
            </SectionHeading>
          </header>

          <div className="grid grid-cols-2 gap-2 shrink-0">
            {article.didYouKnow.slice(0, 4).map((d, i) => (
              <div
                key={i}
                className="rounded-[5px] p-2"
                style={{
                  backgroundColor: palette.cardBg,
                  border: `1px solid ${palette.cardBorder}`,
                }}
              >
                <p
                  className="font-display text-[13px] font-bold leading-none tabular-nums"
                  style={{ color: palette.primary }}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <p className="book-prose text-[8.6px] leading-[1.35] mt-1">{d}</p>
              </div>
            ))}
          </div>

          <section className="grid grid-cols-2 gap-3 shrink-0 pt-0.5">
            <div>
              <SectionHeading accent={palette.primary} size="sm">
                {enrichment.sideArticle.title}
              </SectionHeading>
              <p className={`${bodySizeClass} mt-1`} style={{ color: palette.ink }}>
                {enrichment.sideArticle.body}
              </p>
            </div>
            <div>
              <SectionHeading accent={palette.secondary} size="sm">
                {enrichment.secondSideArticle.title}
              </SectionHeading>
              <p className={`${bodySizeClass} mt-1`} style={{ color: palette.ink }}>
                {enrichment.secondSideArticle.body}
              </p>
            </div>
          </section>

          <div className="mt-auto shrink-0">
            <ConclusionCard
              title="Sonuç"
              text={enrichment.observationTip}
              palette={palette}
              nextArticle={nextArticle}
              onNextArticle={onNextArticle}
            />
          </div>
        </article>
      );

    /* 5. Quote Hero + Observation & Conclusion Closing */
    case 'observation-colophon':
      return (
        <article
          className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-2"
          style={{ color: palette.ink }}
        >
          <header
            className="border-b pb-1 shrink-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SectionHeading accent={palette.primary} size="lg">
              Kullanım Alanları ve Günlük Yaşam
            </SectionHeading>
          </header>

          <QuotePlaque quote={article.quote} palette={palette} />

          <div className="grid grid-cols-12 gap-3 items-start shrink-0">
            <section className="col-span-6 flex flex-col gap-1">
              <SectionHeading accent={palette.primary} size="sm">
                {enrichment.sideArticle.title}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.sideArticle.body}
              </p>
            </section>
            <section
              className="col-span-6 flex flex-col gap-1 pl-2.5 border-l"
              style={{ borderColor: palette.cardBorder }}
            >
              <SectionHeading accent={palette.secondary} size="sm">
                {enrichment.secondSideArticle.title}
              </SectionHeading>
              <p className={bodySizeClass} style={{ color: palette.ink }}>
                {enrichment.secondSideArticle.body}
              </p>
            </section>
          </div>

          <DidYouKnowBanner
            title="Biliyor muydunuz?"
            text={enrichment.observationTip}
            palette={palette}
          />

          <div className="mt-auto shrink-0">
            <ConclusionCard
              title="Sonuç"
              text={article.didYouKnow[article.didYouKnow.length - 1] ?? article.quote}
              palette={palette}
              nextArticle={nextArticle}
              onNextArticle={onNextArticle}
            />
          </div>
        </article>
      );

    /* 6. Summary Ledger Wrap */
    case 'quote-summary-wrap':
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
                Bölüm IV · Özet ve Ek Okuma
              </p>
              <h2
                className="font-display text-[15px] font-bold leading-tight mt-0.5"
                style={{ color: palette.primary }}
              >
                Sonuç ve Bilimsel Notlar
              </h2>
            </div>
            <span
              className="font-display text-[18px] font-bold opacity-35 tabular-nums"
              style={{ color: palette.primary }}
            >
              IV
            </span>
          </header>

          <section className="flex flex-col gap-2 shrink-0">
            <div
              className="border-b pb-1.5"
              style={{ borderColor: palette.cardBorder }}
            >
              <SectionHeading accent={palette.primary} size="sm">
                {enrichment.sideArticle.title}
              </SectionHeading>
              <p className={`${bodySizeClass} mt-1`} style={{ color: palette.ink }}>
                {enrichment.sideArticle.body}
              </p>
            </div>
            <div>
              <SectionHeading accent={palette.secondary} size="sm">
                {enrichment.secondSideArticle.title}
              </SectionHeading>
              <p className={`${bodySizeClass} mt-1`} style={{ color: palette.ink }}>
                {enrichment.secondSideArticle.body}
              </p>
            </div>
          </section>

          <DidYouKnowBanner
            title="Gözlem Notu"
            text={enrichment.observationTip}
            palette={palette}
          />

          <section className="shrink-0">
            <div className="divide-y" style={{ borderColor: palette.cardBorder }}>
              {article.didYouKnow.slice(0, 3).map((d, i) => (
                <div
                  key={i}
                  className="py-1 flex items-start gap-2 book-prose text-[9px] leading-[1.36]"
                  style={{ borderColor: palette.cardBorder }}
                >
                  <span
                    className="font-display font-bold tabular-nums shrink-0 w-4"
                    style={{ color: palette.primary }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-auto shrink-0">
            <ConclusionCard
              title="Sonuç"
              text={article.quote}
              palette={palette}
              nextArticle={nextArticle}
              onNextArticle={onNextArticle}
            />
          </div>
        </article>
      );
  }
}
