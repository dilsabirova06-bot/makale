import { ArrowRight } from 'lucide-react';
import type { Article, Chapter } from '../../types/book';
import type { ArticlePalette } from '../../data/articleArtDirection';
import type { ArticleVisualSpec } from '../../data/articleVisuals';
import type { EncyclopediaPageData } from '../../data/encyclopedia/skyBlue';
import { BOOK_ASSETS } from '../../data/assets';
import {
  ConclusionCard,
  HeroCaptionPhoto,
  HeroPhotoBand,
  PolaroidPhoto,
  QuotePlaque,
  SectionHeading,
} from './MagazineBlocks';

export interface FlagshipPageCtx {
  article: Article;
  chapter: Chapter;
  data: EncyclopediaPageData;
  palette: ArticlePalette;
  bodySizeClass: string;
}

export interface FlagshipPage4Props extends FlagshipPageCtx {
  nextArticle: Article | null;
  nextVisual: ArticleVisualSpec | null;
  onNextArticle: (id: string) => void;
}

function splitDropCap(text: string): { first: string; rest: string } {
  const t = text.trim();
  return t ? { first: t.charAt(0), rest: t.slice(1) } : { first: '', rest: '' };
}

/** Pure HTML/CSS horizontal gas composition bar (zero drawn SVG shapes) */
function GasCompositionBar({ palette }: { palette: ArticlePalette }) {
  const segments = [
    { label: 'Azot (%78)', width: '78%', color: '#164F85' },
    { label: 'Oksijen (%21)', width: '21%', color: '#2B7BB5' },
    { label: 'Diğer (%1)', width: '1%', color: '#7AA6C2' },
  ];
  return (
    <div
      className="w-full h-3.5 rounded-[3px] overflow-hidden flex my-1"
      style={{ border: `1px solid ${palette.cardBorder}` }}
      role="img"
      aria-label="Atmosfer gaz oranları: yüzde 78 azot, yüzde 21 oksijen, yüzde 1 diğer gazlar"
    >
      {segments.map((seg) => (
        <div
          key={seg.label}
          style={{ width: seg.width, backgroundColor: seg.color }}
          title={seg.label}
        />
      ))}
    </div>
  );
}

/* =====================================================================
   PAGE 1 — GÖKYÜZÜ NEDEN MAVİDİR?
   Celestial Cerulean & Sky-Azure Palette · Full-Bleed Real Photo Band
   ===================================================================== */
export function renderFlagshipPage1({
  article,
  chapter,
  data,
  palette,
  bodySizeClass,
}: FlagshipPageCtx) {
  const { p1 } = data;
  const { first, rest } = splitDropCap(p1.paragraphs[0] ?? '');

  return (
    <article
      className="relative box-border h-full min-w-0 min-h-0 flex flex-col gap-1.5"
      style={{ color: palette.ink }}
    >
      <HeroPhotoBand
        src={BOOK_ASSETS.blueSky}
        alt="Açık güneşli bir günde berrak mavi gökyüzü"
        kicker={`${chapter.title} · Makale ${String(article.number).padStart(2, '0')}`}
        title={article.title}
        subtitle={article.subtitle}
        palette={palette}
        heightClass="h-[146px] xl:h-[166px]"
      />

      <SectionHeading accent={palette.primary} size="sm" underline>
        {p1.heading}
      </SectionHeading>

      <div className="flex flex-col gap-1.5">
        <p className={bodySizeClass} style={{ color: palette.ink }}>
          <span
            className="float-left mr-1.5 mt-0.5 font-display text-[2.15rem] font-bold leading-[0.8]"
            style={{ color: palette.primary }}
          >
            {first}
          </span>
          {rest}
        </p>
        {p1.paragraphs.slice(1).map((para, i) => (
          <p key={i} className={bodySizeClass} style={{ color: palette.ink }}>
            {para}
          </p>
        ))}
      </div>

      <aside
        className="rounded-[5px] px-2.5 py-2 mt-auto shrink-0"
        style={{
          backgroundColor: palette.cardBg,
          border: `1px solid ${palette.cardBorder}`,
        }}
      >
        <div className="flex items-baseline justify-between gap-2 mb-0.5">
          <span
            className="text-[7.8px] font-sans font-bold uppercase tracking-[0.15em]"
            style={{ color: palette.primary }}
          >
            {p1.sideTitle}
          </span>
          <span className="text-[7.6px] font-sans" style={{ color: palette.mutedInk }}>
            Deniz seviyesi · kuru hava
          </span>
        </div>
        <GasCompositionBar palette={palette} />
        <div className="grid grid-cols-4 gap-1.5 pt-1 text-[8px] font-sans tabular-nums">
          {p1.sideRows.map((row, idx) => (
            <div key={idx} className="leading-tight">
              <span className="font-bold block" style={{ color: palette.ink }}>
                {row.value}
              </span>
              <span className="truncate block" style={{ color: palette.mutedInk }}>
                {row.label}
              </span>
            </div>
          ))}
        </div>
      </aside>

      <p
        className="border-t pt-1 text-[7.8px] leading-[1.28] font-sans italic shrink-0"
        style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}
      >
        {p1.footnote}
      </p>
    </article>
  );
}

/* =====================================================================
   PAGE 2 — IŞIĞIN GİZLİ YOLCULUĞU
   Real Glass-Prism Optics Photo + Clean Wavelength Scatter Table
   ===================================================================== */
export function renderFlagshipPage2({ data, palette, bodySizeClass }: FlagshipPageCtx) {
  const { p2 } = data;

  return (
    <article
      className="box-border h-full min-w-0 min-h-0 flex flex-col gap-1.5"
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
          Bölüm II · Optik ve Atmosfer Fiziği
        </p>
        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <SectionHeading accent={palette.primary} size="md">
            {p2.heading}
          </SectionHeading>
          <span
            className="font-editorial italic text-[10.5px] shrink-0"
            style={{ color: palette.mutedInk }}
          >
            {p2.subheading}
          </span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3.5 relative shrink-0">
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
          style={{ backgroundColor: palette.cardBorder }}
        />
        <p className={bodySizeClass} style={{ color: palette.ink }}>
          {p2.paragraphs[0]}
        </p>
        <p className={bodySizeClass} style={{ color: palette.ink }}>
          {p2.paragraphs[1]}
        </p>
      </div>

      <HeroCaptionPhoto
        src={BOOK_ASSETS.scienceSpace}
        alt="Cam prizmadan geçen gün ışığının farklı dalga boylarına ayrılması"
        figNum="2.2"
        caption={p2.diagramCaption}
        palette={palette}
        heightClass="h-[106px] xl:h-[122px]"
      />

      <div className="flex flex-col gap-1.5 shrink-0">
        {p2.paragraphs.slice(2).map((para, i) => (
          <p key={i} className={bodySizeClass} style={{ color: palette.ink }}>
            {para}
          </p>
        ))}
      </div>

      <section
        className="rounded-[5px] px-2.5 py-1.5 shrink-0"
        style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
      >
        <p
          className="text-[7.8px] font-sans font-bold uppercase tracking-[0.15em] mb-1"
          style={{ color: palette.primary }}
        >
          {p2.tableTitle}
        </p>
        <table className="w-full border-collapse text-[8.6px] font-sans leading-tight">
          <thead>
            <tr
              className="border-y text-left text-[7.4px] uppercase tracking-[0.12em]"
              style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}
            >
              <th className="py-1 font-bold">Renk</th>
              <th className="py-1 font-bold">Dalga Boyu</th>
              <th className="py-1 font-bold text-right">Saçılma Gücü</th>
            </tr>
          </thead>
          <tbody>
            {p2.tableRows.map((row, idx) => (
              <tr
                key={idx}
                className="border-b last:border-b-0"
                style={{ borderColor: palette.cardBorder }}
              >
                <td className="py-[2.5px] flex items-center gap-1.5 font-semibold">
                  <span
                    className="w-2.5 h-2.5 inline-block shrink-0 rounded-[2px] border border-black/15"
                    style={{ backgroundColor: row.hex }}
                  />
                  <span>{row.color}</span>
                </td>
                <td className="py-[2.5px] tabular-nums" style={{ color: palette.mutedInk }}>
                  {row.wavelength}
                </td>
                <td className="py-[2.5px] tabular-nums text-right">{row.scatter}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <QuotePlaque quote={p2.pullQuote} palette={palette} compact />
    </article>
  );
}

/* =====================================================================
   PAGE 3 — GÜN DOĞUMU VE GÜN BATIMI
   Real Orbital Horizon Photo (Earth's blue atmospheric rim vs black space!)
   ===================================================================== */
export function renderFlagshipPage3({ data, palette, bodySizeClass }: FlagshipPageCtx) {
  const { p3 } = data;

  return (
    <article
      className="box-border h-full min-w-0 min-h-0 flex flex-col gap-1.5"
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
          Bölüm III · Işık Açısı ve Gezegenler
        </p>
        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <SectionHeading accent={palette.primary} size="md">
            {p3.heading}
          </SectionHeading>
          <span
            className="font-editorial italic text-[10.4px] shrink-0"
            style={{ color: palette.mutedInk }}
          >
            {p3.subheading}
          </span>
        </div>
      </header>

      <HeroCaptionPhoto
        src={BOOK_ASSETS.deepSpaceNebula}
        alt="Dünya'nın mavi ince atmosfer tabakası ve arkasındaki karanlık uzay boşluğu"
        figNum="2.3"
        caption={p3.diagramCaption}
        palette={palette}
        heightClass="h-[106px] xl:h-[120px]"
      />

      <div className="flex flex-col gap-1.5 shrink-0">
        <p className={bodySizeClass} style={{ color: palette.ink }}>
          {p3.paragraphs[0]}
        </p>
        <p className={bodySizeClass} style={{ color: palette.ink }}>
          {p3.paragraphs[1]}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-3 items-start shrink-0">
        <div className="col-span-8 flex flex-col gap-1.5">
          <p className={bodySizeClass} style={{ color: palette.ink }}>
            {p3.paragraphs[2]}
          </p>
          <p className={bodySizeClass} style={{ color: palette.ink }}>
            {p3.paragraphs[3]}
          </p>
        </div>
        <aside
          className="col-span-4 rounded-[5px] px-2.5 py-2 flex flex-col gap-1"
          style={{
            backgroundColor: palette.bandBg,
            color: palette.bandText,
          }}
        >
          <p className="text-[7.5px] font-sans font-bold uppercase tracking-[0.14em] text-white/85">
            Atmosfersiz Gökyüzü
          </p>
          <p className="book-prose text-[8.6px] leading-[1.36] text-white/92">
            Ay’da ve uzay boşluğunda ışığı saçacak gaz molekülü bulunmadığından gündüz bile gökyüzü tamamen siyah görünür.
          </p>
        </aside>
      </div>

      <section className="shrink-0">
        <p
          className="text-[7.8px] font-sans font-bold uppercase tracking-[0.15em] mb-1"
          style={{ color: palette.primary }}
        >
          {p3.planetTitle}
        </p>
        <div
          className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-y py-1.5"
          style={{ borderColor: palette.cardBorder }}
        >
          {p3.planets.map((pl, idx) => (
            <div
              key={idx}
              className="leading-[1.28] border-b border-dotted pb-1 last:border-b-0"
              style={{ borderColor: palette.cardBorder }}
            >
              <p className="text-[9px] font-sans font-bold">
                <span>{pl.name}</span>{' '}
                <span className="font-normal" style={{ color: palette.mutedInk }}>
                  · {pl.sky}
                </span>
              </p>
              <p className="book-prose text-[8.2px]" style={{ color: palette.mutedInk }}>
                {pl.reason}
              </p>
            </div>
          ))}
        </div>
      </section>

      <aside
        className="mt-auto rounded-[5px] px-3 py-1.5 shrink-0"
        style={{
          backgroundColor: palette.cardBg,
          border: `1px solid ${palette.cardBorder}`,
        }}
      >
        <p className="text-[8.5px] font-sans font-bold leading-tight" style={{ color: palette.primary }}>
          {p3.extraFactTitle}
        </p>
        <p className="book-prose text-[8.7px] leading-[1.36] mt-0.5">{p3.extraFactBody}</p>
      </aside>
    </article>
  );
}

/* =====================================================================
   PAGE 4 — DOĞADAKİ İNCE İZLER VE SONUÇ
   ===================================================================== */
export function renderFlagshipPage4({
  data,
  palette,
  bodySizeClass,
  nextArticle,
  onNextArticle,
}: FlagshipPage4Props) {
  const { p4 } = data;

  return (
    <article
      className="box-border h-full min-w-0 min-h-0 flex flex-col gap-1.5"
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
          Bölüm IV · Ek Keşifler ve Sonuç
        </p>
        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <SectionHeading accent={palette.primary} size="md">
            {p4.heading}
          </SectionHeading>
          <span
            className="font-editorial italic text-[10.3px] shrink-0"
            style={{ color: palette.mutedInk }}
          >
            {p4.subheading}
          </span>
        </div>
      </header>

      <section className="grid grid-cols-12 gap-3 items-start shrink-0">
        <div className="col-span-7 flex flex-col gap-1.5">
          <h3 className="font-display text-[12.5px] font-bold" style={{ color: palette.primary }}>
            {p4.extraTitle}
          </h3>
          <p className={bodySizeClass} style={{ color: palette.ink }}>
            {p4.extraParagraphs[0]}
          </p>
          <p className={bodySizeClass} style={{ color: palette.ink }}>
            {p4.extraParagraphs[1]}
          </p>
        </div>
        <div className="col-span-5 pt-0.5">
          <PolaroidPhoto
            src={BOOK_ASSETS.rainbowCloudsSky}
            alt="Üst atmosfer katmanlarında güneş ışığının oluşturduğu renkli kırılmalar"
            caption="Üst atmosfer katmanlarında güneş ışığının oluşturduğu renkli ışık kırılmaları."
            palette={palette}
            tilt="right"
            heightClass="h-[100px] xl:h-[114px]"
          />
        </div>
      </section>

      <p className={`${bodySizeClass} shrink-0`} style={{ color: palette.ink }}>
        {p4.extraParagraphs[2]}
      </p>

      <section
        className="rounded-[5px] px-2.5 py-1.5 shrink-0"
        style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
      >
        <p
          className="text-[7.7px] font-sans font-bold uppercase tracking-[0.15em] mb-1"
          style={{ color: palette.primary }}
        >
          {p4.factsTitle}
        </p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 book-prose text-[8.8px] leading-[1.34]">
          {p4.facts.map((fact, idx) => (
            <div key={idx} className="flex items-start gap-1.5">
              <span
                className="font-display font-bold shrink-0 tabular-nums"
                style={{ color: palette.primary }}
              >
                {idx + 1}.
              </span>
              <span>{fact}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="shrink-0">
        <p
          className="text-[7.8px] font-sans font-bold uppercase tracking-[0.15em] mb-0.5"
          style={{ color: palette.secondary }}
        >
          {p4.misconceptionsTitle}
        </p>
        <div
          className="border-t divide-y"
          style={{ borderColor: palette.cardBorder }}
        >
          {p4.misconceptions.map((m, idx) => (
            <div
              key={idx}
              className="grid grid-cols-12 gap-2 py-1 text-[8.6px] leading-[1.3]"
              style={{ borderColor: palette.cardBorder }}
            >
              <p className="col-span-5 font-editorial italic" style={{ color: palette.primary }}>
                {m.myth}
              </p>
              <p className="col-span-7 book-prose">{m.fact}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-auto shrink-0">
        <ConclusionCard
          title={p4.conclusionTitle}
          text={p4.pullQuote}
          palette={palette}
          nextArticle={nextArticle}
          onNextArticle={onNextArticle}
        />
      </div>

      {!nextArticle && (
        <div className="flex items-center justify-end text-[8px]" style={{ color: palette.mutedInk }}>
          <span>Bölüm Sonu</span>
          <ArrowRight className="w-3 h-3 ml-1" />
        </div>
      )}
    </article>
  );
}
