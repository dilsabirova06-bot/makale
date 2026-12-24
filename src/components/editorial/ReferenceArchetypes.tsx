import { ArrowRight, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import type { Article } from '../../types/book';
import type { ArticleVisualSpec, GalleryPhoto } from '../../data/articleVisuals';
import type { ArticlePalette } from '../../data/articleArtDirection';
import type { EditorialPageContext } from './PageIntroAndBody';

export interface ArchetypePage3Props extends EditorialPageContext {
  activePin: number;
  onSelectPin: (num: number) => void;
}

export interface ArchetypePage4Props extends EditorialPageContext {
  nextArticle: Article | null;
  nextVisual: ArticleVisualSpec | null;
  onNextArticle: (id: string) => void;
}

/**
 * STRICT WHOLE-ARTICLE ZERO-DUPLICATION PHOTO ACCESSOR:
 * Each gallery index is assigned to AT MOST ONE page and AT MOST ONE slot
 * across the entire 4-page article:
 *   g[0] -> Page 1 ONLY
 *   g[1] -> Page 2 ONLY (or Page 3 in gallery-bleed)
 *   g[2] -> Page 3 ONLY (or Page 4 in gallery-bleed)
 *   g[3] -> Page 4 ONLY
 * Never loops back, never falls back to an earlier page's photo!
 */
function getUniquePhoto(visual: ArticleVisualSpec, idx: number): GalleryPhoto | null {
  const gallery = visual.gallery ?? [];
  if (idx < 0 || idx >= gallery.length) return null;
  return gallery[idx];
}

function splitDropCap(text: string): { first: string; rest: string } {
  const t = (text ?? '').trim();
  return t ? { first: t.charAt(0), rest: t.slice(1) } : { first: '', rest: '' };
}

function safeParagraphs(section?: { heading: string; paragraphs: string[] }, max = 2): string[] {
  if (!section) return [];
  return section.paragraphs.slice(0, max);
}

/** Organic structural wave SVG divider matching the pastel-wave & modern-bento magazine PDFs */
function WaveFooterBand({
  primaryColor,
  accentColor,
  height = 22,
}: {
  primaryColor: string;
  accentColor: string;
  height?: number;
}) {
  return (
    <div className="w-full overflow-hidden leading-none shrink-0 mt-auto" aria-hidden="true">
      <svg
        viewBox="0 0 600 44"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height }}
      >
        <path
          d="M0,22 C130,2 250,42 390,18 C485,3 545,14 600,8 L600,44 L0,44 Z"
          fill={accentColor}
          opacity="0.92"
        />
        <path
          d="M0,28 C145,10 275,44 430,24 C505,15 555,20 600,15 L600,44 L0,44 Z"
          fill={primaryColor}
        />
      </svg>
    </div>
  );
}

/** Typographic circular stat medallion used instead of repeating hero photos */
function StatMedallion({
  value,
  palette,
  size = 54,
}: {
  value: string;
  palette: ArticlePalette;
  size?: number;
}) {
  const shortText = value.length > 9;
  return (
    <div
      className="rounded-full shrink-0 flex items-center justify-center text-center px-1 shadow-md ring-2 ring-white"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${palette.waveColor} 0%, ${palette.primary} 100%)`,
        color: palette.highlight,
      }}
    >
      <span
        className={`font-display font-black leading-[1.05] ${
          shortText ? 'text-[9.5px]' : 'text-[12px]'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

/** Auto-scaling stat value so long words like "Perseverance" never overflow cards */
function SmartStatValue({
  value,
  color,
  className = '',
}: {
  value: string;
  color: string;
  className?: string;
}) {
  const len = value.length;
  const sizeCls =
    len >= 12 ? 'text-[8.6px]' : len >= 9 ? 'text-[9.6px]' : 'text-[11px]';
  return (
    <div
      className={`font-display font-black leading-tight break-words ${sizeCls} ${className}`}
      style={{ color }}
    >
      {value}
    </div>
  );
}

function NextArticleMiniCard({
  nextArticle,
  palette,
  onNextArticle,
  dark = false,
}: {
  nextArticle: Article | null;
  nextVisual: ArticleVisualSpec | null;
  palette: ArticlePalette;
  onNextArticle: (id: string) => void;
  dark?: boolean;
}) {
  if (!nextArticle) return null;
  return (
    <button
      type="button"
      onClick={() => onNextArticle(nextArticle.id)}
      className="w-full text-left flex items-center gap-2.5 p-2 rounded-[10px] transition-all hover:brightness-[0.98] cursor-pointer shrink-0 group"
      style={{
        backgroundColor: dark ? 'rgba(255,255,255,0.12)' : palette.cardBg,
        border: `1px solid ${dark ? 'rgba(255,255,255,0.22)' : palette.cardBorder}`,
      }}
    >
      <div
        className="w-10 h-10 rounded-[8px] shrink-0 flex items-center justify-center font-display font-black text-[13px] tabular-nums"
        style={{
          backgroundColor: dark ? palette.highlight : palette.primary,
          color: dark ? palette.highlightText : '#FAF7F0',
        }}
      >
        {String(nextArticle.number).padStart(2, '0')}
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="text-[7.5px] font-sans font-bold uppercase tracking-[0.14em]"
          style={{ color: dark ? palette.highlight : palette.primary }}
        >
          Sonraki Makale · No. {String(nextArticle.number).padStart(2, '0')}
        </div>
        <div
          className="font-display font-bold text-[11px] leading-tight truncate"
          style={{ color: dark ? '#FAF7F0' : palette.ink }}
        >
          {nextArticle.title}
        </div>
      </div>
      <span
        className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5"
        style={{
          backgroundColor: dark ? palette.highlight : palette.primary,
          color: dark ? palette.highlightText : '#FAF7F0',
        }}
      >
        <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}

/* =====================================================================
   ARCHETYPE 1: POP-SCIENCE (inspired by gokkusagi.pdf / How It Works)
   STRICT 1-PHOTO-PER-PAGE: P1=g[0], P2=g[1], P3=g[2], P4=g[3] — ZERO repeats!
   ===================================================================== */

function renderPopSciencePage1(ctx: EditorialPageContext) {
  const { article, chapter, visual, enrichment, art, bodySizeClass } = ctx;
  const { palette } = art;
  const p0 = getUniquePhoto(visual, 0);
  const sec0 = article.sections[0];
  const sec1 = article.sections[1];
  const { first, rest } = splitDropCap(sec0?.paragraphs[0] ?? article.subtitle);

  return (
    <article className="min-h-full flex flex-col gap-2 pb-1" style={{ color: palette.ink }}>
      {/* Full-width radiant hero banner (unique photo g[0]) */}
      <div className="relative rounded-[10px] overflow-hidden h-[140px] xl:h-[154px] shrink-0">
        {p0 && <img src={p0.src} alt={article.title} className="w-full h-full object-cover object-center" />}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,24,46,0.44) 0%, rgba(12,24,46,0.28) 42%, rgba(12,24,46,0.84) 100%)',
          }}
        />
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[7.5px] font-sans font-extrabold uppercase tracking-[0.14em]"
            style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
          >
            <Sparkles className="w-2.5 h-2.5" />
            {chapter.shortTitle}
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-2.5 flex flex-col items-start gap-1">
          <h1
            className="font-display font-black uppercase tracking-[-0.015em] text-[20px] xl:text-[22.5px] leading-[1.03] text-white m-0"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.55)' }}
          >
            {article.title}
          </h1>
          <span
            className="inline-block px-2 py-0.5 rounded-[4px] font-sans font-bold text-[8.6px] leading-snug max-w-[96%]"
            style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
          >
            {article.subtitle}
          </span>
        </div>
      </div>

      {/* Main Split: 2/3 prose + bottom numbered box | 1/3 typographic fact sidebar (zero duplicate photos!) */}
      <div className="flex-1 grid grid-cols-[1.62fr_1fr] gap-2 items-stretch">
        <div className="min-w-0 flex flex-col gap-2">
          <div className="columns-2 gap-2.5">
            <p className={`${bodySizeClass} m-0`} style={{ color: palette.ink }}>
              <span
                className="float-left mr-1.5 mt-0.5 w-6 h-6 inline-flex items-center justify-center rounded-[4px] font-display font-black text-[16px] leading-none"
                style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
              >
                {first}
              </span>
              {rest}
            </p>
            {sec0?.paragraphs[1] && (
              <p className={`${bodySizeClass} mt-1.5 m-0`} style={{ color: palette.ink }}>
                {sec0.paragraphs[1]}
              </p>
            )}
            {sec1?.paragraphs[0] && (
              <p className={`${bodySizeClass} mt-1.5 m-0`} style={{ color: palette.ink }}>
                {sec1.paragraphs[0]}
              </p>
            )}
          </div>

          <div
            className="mt-auto rounded-[9px] p-2.5 shrink-0"
            style={{
              backgroundColor: palette.cardBg,
              border: `1.5px solid ${palette.highlight}`,
            }}
          >
            <div
              className="inline-block px-1.5 py-0.5 rounded-[3px] font-sans font-extrabold text-[7.8px] uppercase tracking-[0.12em] mb-1.5"
              style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
            >
              {visual.infographicTitle}
            </div>
            <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5">
              {visual.pins.slice(0, 4).map((pin) => (
                <div key={pin.number} className="flex items-start gap-1.5 text-[7.8px] leading-[1.26]">
                  <span
                    className="w-4 h-4 rounded-full inline-flex items-center justify-center font-sans font-black text-[7px] shrink-0 mt-0.5"
                    style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
                  >
                    {pin.number}
                  </span>
                  <span className="font-sans text-[#262018]">
                    <strong>{pin.title}:</strong> {pin.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Fact Sidebar — rich typography & stats, ZERO repeated photos */}
        <aside
          className="min-w-0 flex flex-col gap-2 rounded-[9px] p-2"
          style={{
            backgroundColor: palette.cardBg,
            border: `1px solid ${palette.cardBorder}`,
          }}
        >
          <div className="rounded-[7px] overflow-hidden bg-white border border-black/8">
            <div
              className="px-2 py-1 font-sans font-extrabold text-[7.4px] uppercase tracking-[0.12em] flex items-center gap-1"
              style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
            >
              <Lightbulb className="w-2.5 h-2.5 shrink-0" />
              Biliyor muydunuz?
            </div>
            <p className="p-2 text-[7.9px] leading-[1.36] font-sans m-0" style={{ color: palette.ink }}>
              {article.didYouKnow[0]}
            </p>
          </div>

          <div className="rounded-[7px] overflow-hidden bg-white border border-black/8">
            <div
              className="px-2 py-1 font-sans font-extrabold text-[7.2px] uppercase tracking-[0.1em]"
              style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
            >
              {enrichment.sideArticle.title}
            </div>
            <p className="p-2 text-[7.8px] leading-[1.34] font-sans m-0" style={{ color: palette.ink }}>
              {enrichment.sideArticle.body}
            </p>
          </div>

          <div
            className="mt-auto rounded-[7px] p-2.5 flex flex-col gap-1 shrink-0"
            style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
          >
            <div
              className="text-[7px] font-sans font-bold uppercase tracking-[0.12em]"
              style={{ color: palette.highlight }}
            >
              Öne Çıkan Veri
            </div>
            <div className="font-display font-black text-[16px] leading-tight">
              {enrichment.stats[0].value}
            </div>
            <div className="text-[7.6px] font-sans leading-snug opacity-92">
              {enrichment.stats[0].label}
            </div>
            <div className="pt-1.5 mt-1 border-t border-white/20 text-[7.6px] font-editorial italic opacity-92 leading-snug">
              “{article.quote}”
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

function renderPopSciencePage2(ctx: EditorialPageContext) {
  const { article, visual, enrichment, art } = ctx;
  const { palette } = art;
  // P2 owns strictly g[1] — g[0] belongs to P1, g[2] to P3, g[3] to P4!
  const mainPlate = getUniquePhoto(visual, 1);
  const sec1 = article.sections[1];
  const sec2 = article.sections[2];

  return (
    <article className="min-h-full flex flex-col gap-2 pb-1" style={{ color: palette.ink }}>
      <div className="text-center shrink-0">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-[7.5px] font-sans font-extrabold uppercase tracking-[0.16em] mb-1"
          style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
        >
          {visual.infographicTitle}
        </span>
        <h2
          className="font-display font-black text-[17px] xl:text-[18.5px] leading-tight uppercase tracking-[-0.01em] m-0"
          style={{ color: palette.waveColor }}
        >
          {sec1?.heading ?? article.title}
        </h2>
        <p className="text-[8.4px] font-sans italic m-0 mt-0.5" style={{ color: palette.mutedInk }}>
          {visual.infographicSubtitle}
        </p>
      </div>

      {/* Main Plate (g[1] if unique) + Numbered Guide */}
      <div
        className={`grid gap-2 p-2 rounded-[10px] items-stretch shrink-0 ${
          mainPlate ? 'grid-cols-[1.42fr_1fr]' : 'grid-cols-1'
        }`}
        style={{
          backgroundColor: palette.cardBg,
          border: `1.5px solid ${palette.highlight}`,
        }}
      >
        {mainPlate && (
          <div className="relative rounded-[7px] overflow-hidden min-h-[206px]">
            <img src={mainPlate.src} alt={mainPlate.caption} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/76 via-transparent to-transparent" />
            {visual.pins.slice(0, 4).map((pin) => (
              <span
                key={pin.number}
                style={{
                  left: `${Math.min(86, Math.max(12, pin.x))}%`,
                  top: `${Math.min(72, Math.max(16, pin.y))}%`,
                  backgroundColor: palette.highlight,
                  color: palette.highlightText,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full inline-flex items-center justify-center font-sans font-black text-[9px] shadow-md ring-2 ring-white/90"
              >
                {pin.number}
              </span>
            ))}
            <div className="absolute inset-x-2 bottom-1.5 text-[7.6px] font-sans text-white/95 leading-snug">
              <strong>Şekil {article.number}.2:</strong> {mainPlate.caption}
            </div>
          </div>
        )}

        <div className={`flex flex-col gap-1.5 ${mainPlate ? '' : 'grid grid-cols-2'}`}>
          {visual.pins.slice(0, 6).map((pin) => (
            <div
              key={pin.number}
              className="flex items-start gap-1.5 bg-white/96 rounded-[6px] px-2 py-1.5 border border-black/6"
            >
              <span
                className="w-4 h-4 rounded-full inline-flex items-center justify-center font-sans font-black text-[7.8px] shrink-0 mt-0.5"
                style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
              >
                {pin.number}
              </span>
              <div className="min-w-0">
                <div className="font-sans font-bold text-[7.9px] leading-tight" style={{ color: palette.waveColor }}>
                  {pin.title}
                </div>
                <p className="text-[7.2px] leading-[1.26] font-sans m-0 mt-0.5" style={{ color: palette.ink }}>
                  {pin.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Highlight BİLİYOR MUYDUNUZ strip (clean, no duplicate photo!) */}
      <div
        className="rounded-[9px] px-3 py-2 flex items-center gap-3 shrink-0"
        style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
      >
        <div
          className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0"
          style={{ backgroundColor: palette.waveColor, color: palette.highlight }}
        >
          <Lightbulb className="w-3.5 h-3.5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-sans font-black text-[8.4px] uppercase tracking-[0.12em]">
            Biliyor muydunuz?
          </div>
          <p className="text-[8.3px] font-sans font-semibold leading-snug mt-0.5 m-0">
            {article.didYouKnow[1]}
          </p>
        </div>
      </div>

      {/* Two Bottom Side-by-Side Feature Cards — clean typographic data cards (g[2]/g[3] reserved for P3/P4!) */}
      <div className="flex-1 grid grid-cols-2 gap-2 items-stretch">
        <div className="rounded-[9px] overflow-hidden bg-white border border-black/10 flex flex-col">
          <div
            className="px-2.5 py-1 font-sans font-extrabold text-[7.8px] uppercase tracking-[0.1em] truncate shrink-0"
            style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
          >
            {enrichment.sideArticle.title}
          </div>
          <div className="p-2.5 flex-1 flex flex-col gap-2">
            <p className="text-[8.2px] font-sans leading-[1.38] m-0">{enrichment.sideArticle.body}</p>
            <div
              className="mt-auto rounded-[6px] px-2.5 py-1.5 flex items-center justify-between gap-2"
              style={{ backgroundColor: palette.cardBg }}
            >
              <span className="text-[7.2px] font-sans font-bold uppercase" style={{ color: palette.mutedInk }}>
                {enrichment.stats[2].label}
              </span>
              <span className="font-display font-black text-[12px] shrink-0" style={{ color: palette.waveColor }}>
                {enrichment.stats[2].value}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-[9px] overflow-hidden bg-white border border-black/10 flex flex-col">
          <div
            className="px-2.5 py-1 font-sans font-extrabold text-[7.8px] uppercase tracking-[0.1em] truncate shrink-0"
            style={{ backgroundColor: palette.secondary, color: '#FAF7F0' }}
          >
            {sec2?.heading ?? enrichment.secondSideArticle.title}
          </div>
          <div className="p-2.5 flex-1 flex flex-col gap-2">
            <p className="text-[8.2px] font-sans leading-[1.38] m-0">
              {sec2?.paragraphs[0] ?? enrichment.secondSideArticle.body}
            </p>
            <div
              className="mt-auto rounded-[6px] px-2.5 py-1.5 flex items-center justify-between gap-2"
              style={{ backgroundColor: palette.cardBg }}
            >
              <span className="text-[7.2px] font-sans font-bold uppercase" style={{ color: palette.mutedInk }}>
                {enrichment.stats[3].label}
              </span>
              <span className="font-display font-black text-[12px] shrink-0" style={{ color: palette.waveColor }}>
                {enrichment.stats[3].value}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function renderPopSciencePage3(props: ArchetypePage3Props) {
  const { article, visual, enrichment, art, bodySizeClass, activePin, onSelectPin } = props;
  const { palette } = art;
  // Strictly g[2] ONLY — NEVER falls back to g[1] or g[0]!
  const pPlate = getUniquePhoto(visual, 2);

  return (
    <article className="min-h-full flex flex-col gap-1.5 pb-1" style={{ color: palette.ink }}>
      <div
        className="rounded-[10px] px-3 py-1.5 flex items-center justify-between gap-2 shrink-0"
        style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
      >
        <div className="min-w-0">
          <div
            className="text-[7px] font-sans font-extrabold uppercase tracking-[0.16em]"
            style={{ color: palette.highlight }}
          >
            Derinlemesine İnceleme · Şekil {article.number}.3
          </div>
          <h2 className="font-display font-black text-[14.5px] leading-tight truncate m-0">
            {enrichment.deepHeading}
          </h2>
        </div>
        <span
          className="px-2.5 py-0.5 rounded-[5px] font-display font-black text-[10px] shrink-0"
          style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
        >
          {enrichment.stats[1].value}
        </span>
      </div>

      {/* items-start prevents figure card from stretching with an empty white box below the photo */}
      <div className={`grid gap-2.5 shrink-0 ${pPlate ? 'grid-cols-[1.42fr_1fr] items-start' : 'grid-cols-1'}`}>
        <div className={pPlate ? 'flex flex-col gap-1.5 min-w-0' : 'columns-2 gap-3.5'}>
          {enrichment.deepParagraphs.slice(0, pPlate ? 2 : 3).map((p, i) => (
            <p
              key={i}
              className={`${bodySizeClass} text-[9px] leading-[1.36] m-0 ${pPlate ? '' : 'mb-1.5'}`}
              style={{ color: palette.ink }}
            >
              {p}
            </p>
          ))}
        </div>
        {pPlate && (
          <figure className="self-start rounded-[8px] overflow-hidden border border-black/10 bg-white m-0">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src={pPlate.src} alt={pPlate.caption} className="w-full h-full object-cover object-center" />
            </div>
            <figcaption className="px-2 py-1 text-[7.1px] font-sans leading-tight" style={{ color: palette.mutedInk }}>
              {pPlate.caption}
            </figcaption>
          </figure>
        )}
      </div>

      {!pPlate && (
        <div
          className="rounded-[8px] px-3 py-2 text-center shrink-0"
          style={{ backgroundColor: `${palette.cardBg}AA`, border: `1px solid ${palette.cardBorder}` }}
        >
          <blockquote className="m-0 font-editorial italic font-semibold text-[10.2px] leading-snug" style={{ color: palette.waveColor }}>
            “{article.quote}”
          </blockquote>
        </div>
      )}

      <div className="grid grid-cols-4 gap-1.5 shrink-0">
        {enrichment.stats.map((st, idx) => (
          <div
            key={idx}
            className="min-w-0 rounded-[8px] px-1.5 py-1.5 text-center flex flex-col justify-center"
            style={{
              backgroundColor: idx % 2 === 0 ? palette.cardBg : '#FFFFFF',
              border: `1px solid ${palette.cardBorder}`,
            }}
          >
            <SmartStatValue value={st.value} color={palette.waveColor} />
            <div className="text-[6.8px] font-sans font-semibold leading-tight mt-0.5" style={{ color: palette.mutedInk }}>
              {st.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1 shrink-0">
        <div className="text-[7.4px] font-sans font-extrabold uppercase tracking-[0.14em]" style={{ color: palette.waveColor }}>
          Adım Adım Özet Kartları
        </div>
        <div className="grid grid-cols-2 gap-1.5 items-stretch">
          {visual.pins.slice(0, 4).map((pin) => {
            const isSelected = activePin === pin.number;
            return (
              <button
                key={pin.number}
                type="button"
                onClick={() => onSelectPin(pin.number)}
                className="w-full text-left rounded-[8px] p-2 transition-all cursor-pointer flex flex-col justify-start gap-1"
                style={{
                  backgroundColor: isSelected ? palette.highlight : '#FFFFFF',
                  color: isSelected ? palette.highlightText : palette.ink,
                  border: `1px solid ${isSelected ? palette.waveColor : palette.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className="w-4 h-4 rounded-full inline-flex items-center justify-center font-sans font-black text-[7.5px] shrink-0"
                    style={{
                      backgroundColor: isSelected ? palette.waveColor : palette.highlight,
                      color: isSelected ? '#FAF7F0' : palette.highlightText,
                    }}
                  >
                    {pin.number}
                  </span>
                  <span className="font-sans font-extrabold text-[8.2px] leading-tight">{pin.title}</span>
                </div>
                <p className="text-[7.5px] font-sans leading-[1.28] opacity-95 m-0">{pin.text}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="mt-auto rounded-[8px] px-2.5 py-1.5 flex items-center gap-2 shrink-0"
        style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
      >
        <span
          className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0"
          style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
        >
          <Lightbulb className="w-3.5 h-3.5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[7px] font-sans font-extrabold uppercase tracking-[0.12em]" style={{ color: palette.waveColor }}>
            İlginç Gerçek
          </div>
          <p className="text-[7.7px] font-sans leading-snug m-0 mt-0.5">{article.didYouKnow[2]}</p>
        </div>
      </div>
    </article>
  );
}

function renderPopSciencePage4(props: ArchetypePage4Props) {
  const { article, visual, enrichment, art, bodySizeClass, nextArticle, nextVisual, onNextArticle } = props;
  const { palette } = art;
  const secLast = article.sections[article.sections.length - 1];
  const secPrev = article.sections[Math.max(0, article.sections.length - 2)];
  // Strictly g[3] ONLY — NEVER falls back to g[0], g[1], or g[2]!
  const pClosing = getUniquePhoto(visual, 3);

  return (
    <article className="min-h-full flex flex-col gap-2 pb-1" style={{ color: palette.ink }}>
      <div className="flex items-center justify-between gap-2 border-b-2 pb-1 shrink-0" style={{ borderColor: palette.highlight }}>
        <h2 className="font-display font-black text-[15.5px] leading-tight uppercase m-0" style={{ color: palette.waveColor }}>
          {secPrev?.heading ?? 'Büyük Resim'}
        </h2>
        <span
          className="px-2 py-0.5 rounded-[4px] font-sans font-bold text-[7.4px] uppercase tracking-[0.12em] shrink-0"
          style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
        >
          Kapanış Dosyası
        </span>
      </div>

      <div className={`grid gap-2.5 shrink-0 ${pClosing ? 'grid-cols-[1.28fr_1fr] items-start' : 'grid-cols-1'}`}>
        <div className={pClosing ? 'flex flex-col gap-1.5 min-w-0' : 'columns-2 gap-3.5'}>
          {safeParagraphs(secPrev, 2).map((p, i) => (
            <p key={i} className={`${bodySizeClass} text-[9.6px] leading-[1.42] m-0 ${pClosing ? '' : 'mb-1.5'}`}>
              {p}
            </p>
          ))}
        </div>
        {pClosing && (
          <figure className="self-start m-0 rounded-[8px] overflow-hidden border border-black/10 bg-white">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src={pClosing.src} alt={pClosing.caption} className="w-full h-full object-cover object-center" />
            </div>
            <figcaption className="px-2 py-1 text-[7.4px] font-sans leading-snug" style={{ color: palette.mutedInk }}>
              {pClosing.caption}
            </figcaption>
          </figure>
        )}
      </div>

      <div
        className="rounded-[9px] p-2.5 shrink-0"
        style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
      >
        <div className="font-sans font-extrabold text-[8px] uppercase tracking-[0.12em]" style={{ color: palette.waveColor }}>
          {enrichment.secondSideArticle.title}
        </div>
        <p className="text-[8.3px] font-sans leading-[1.36] m-0 mt-1">{enrichment.secondSideArticle.body}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 shrink-0 items-stretch">
        <div className="rounded-[9px] p-2.5 flex flex-col justify-start" style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}>
          <div className="text-[7px] font-sans font-bold uppercase tracking-[0.14em] mb-1" style={{ color: palette.highlight }}>
            Gözlem Notu
          </div>
          <p className="text-[8.2px] font-sans leading-[1.36] opacity-95 m-0">{enrichment.observationTip}</p>
        </div>
        <div
          className="rounded-[9px] p-2.5 flex flex-col justify-center"
          style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
        >
          <blockquote className="m-0 font-editorial italic font-bold text-[11px] leading-[1.32]">
            “{article.quote}”
          </blockquote>
        </div>
      </div>

      {!pClosing && (
        <div
          className="rounded-[9px] p-2.5 shrink-0 bg-white"
          style={{ border: `1px solid ${palette.cardBorder}` }}
        >
          <div className="font-sans font-extrabold text-[7.8px] uppercase tracking-[0.12em] mb-1.5" style={{ color: palette.waveColor }}>
            Bir Bakışta Öne Çıkan Bilgiler
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {article.didYouKnow.slice(0, 3).map((fact, idx) => (
              <div key={idx} className="flex items-start gap-2 text-[8px] font-sans leading-[1.34]">
                <span
                  className="w-4 h-4 rounded-full inline-flex items-center justify-center font-sans font-black text-[7.4px] shrink-0 mt-0.5"
                  style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
                >
                  {idx + 1}
                </span>
                <span>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {secLast && secLast !== secPrev && (
        <div className="rounded-[9px] px-2.5 py-2 bg-white border border-black/8 shrink-0">
          <h3 className="font-display font-bold text-[12px] mb-1 m-0" style={{ color: palette.waveColor }}>
            {secLast.heading}
          </h3>
          {safeParagraphs(secLast, pClosing ? 1 : 2).map((p, i) => (
            <p key={i} className={`${bodySizeClass} text-[9.4px] leading-[1.38] m-0 ${i > 0 ? 'mt-1.5' : ''}`}>
              {p}
            </p>
          ))}
        </div>
      )}

      <div className="mt-auto pt-1 shrink-0">
        <NextArticleMiniCard
          nextArticle={nextArticle}
          nextVisual={nextVisual}
          palette={palette}
          onNextArticle={onNextArticle}
        />
      </div>
    </article>
  );
}

/* =====================================================================
   ARCHETYPE 2: PASTEL-WAVE (inspired by kedilerin_ruyasi.pdf)
   Zero repeated images across each open spread!
   ===================================================================== */

function renderPastelWavePage1(ctx: EditorialPageContext) {
  const { article, chapter, visual, art, bodySizeClass } = ctx;
  const { palette } = art;
  const p0 = getUniquePhoto(visual, 0);
  const sec0 = article.sections[0];
  const sec1 = article.sections[1];
  const { first, rest } = splitDropCap(sec0?.paragraphs[0] ?? article.subtitle);

  return (
    <article className="min-h-full flex flex-col rounded-[10px]" style={{ color: palette.ink, backgroundColor: '#FFFFFF' }}>
      <div className="relative h-[228px] xl:h-[256px] w-full shrink-0 overflow-hidden rounded-t-[10px]">
        {p0 && <img src={p0.src} alt={article.title} className="w-full h-full object-cover object-center" />}
        <div
          className="absolute inset-x-0 bottom-0 h-[56%]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.88) 68%, #FFFFFF 100%)',
          }}
        />
        <div className="absolute top-2.5 inset-x-0 flex justify-center">
          <span
            className="px-3 py-0.5 rounded-full bg-white/94 shadow-sm text-[8px] font-sans font-extrabold tracking-[0.08em]"
            style={{ color: palette.primary, border: `1.5px solid ${palette.primary}` }}
          >
            {chapter.title}
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-1 text-center">
          <div className="font-editorial italic text-[13.5px] leading-tight font-semibold" style={{ color: palette.ink }}>
            {article.subtitle}
          </div>
          <h1
            className="font-display font-black uppercase text-[20px] xl:text-[23px] leading-[1.04] tracking-[0.01em] mt-0.5 m-0"
            style={{ color: palette.primary }}
          >
            {article.title}
          </h1>
          <div className="mt-1 flex items-center justify-center gap-2 text-[7.5px] font-sans" style={{ color: palette.mutedInk }}>
            <span className="h-px w-8" style={{ backgroundColor: palette.primary, opacity: 0.45 }} />
            <span>Makale No. {String(article.number).padStart(2, '0')} · {article.readTime} dk okuma</span>
            <span className="h-px w-8" style={{ backgroundColor: palette.primary, opacity: 0.45 }} />
          </div>
        </div>
      </div>

      <div className="flex-1 px-3.5 pt-2.5 pb-2 grid grid-cols-2 gap-3.5">
        <div className="min-w-0 flex flex-col gap-2">
          <p className={`${bodySizeClass} m-0`} style={{ color: palette.ink }}>
            <span
              className="float-left mr-1.5 mt-0.5 font-display text-[2.3rem] font-black leading-[0.8]"
              style={{ color: palette.primary }}
            >
              {first}
            </span>
            {rest}
          </p>
          {sec0?.paragraphs[1] && (
            <p className={`${bodySizeClass} m-0`} style={{ color: palette.ink }}>
              {sec0.paragraphs[1]}
            </p>
          )}
        </div>
        <div className="min-w-0 pl-3.5 border-l flex flex-col gap-1.5" style={{ borderColor: palette.cardBorder }}>
          <h2 className="font-sans font-extrabold uppercase text-[9.5px] tracking-[0.08em] m-0" style={{ color: palette.primary }}>
            {sec1?.heading ?? 'Nasıl İşler?'}
          </h2>
          {safeParagraphs(sec1, 2).map((p, i) => (
            <p key={i} className={`${bodySizeClass} m-0`} style={{ color: palette.ink }}>
              {p}
            </p>
          ))}
        </div>
      </div>

      <WaveFooterBand primaryColor={palette.waveColor} accentColor={palette.cardBg} height={24} />
    </article>
  );
}

function renderPastelWavePage2(ctx: EditorialPageContext) {
  const { article, chapter, visual, enrichment, art } = ctx;
  const { palette } = art;
  // Strictly g[1] ONLY — g[2] reserved for Page 3, g[3] for Page 4!
  const pCozy = getUniquePhoto(visual, 1);

  const cards = [
    { title: article.sections[2]?.heading ?? 'Merak Edilen', body: article.sections[2]?.paragraphs[0] ?? article.didYouKnow[0] },
    { title: enrichment.sideArticle.title, body: enrichment.sideArticle.body },
    { title: 'İlginç Bulgu', body: article.didYouKnow[0] },
    { title: enrichment.secondSideArticle.title, body: enrichment.secondSideArticle.body },
    { title: 'Biliyor muydunuz?', body: article.didYouKnow[1] },
    { title: 'Dikkat Çeken Not', body: article.didYouKnow[2] },
  ];

  return (
    <article
      className="min-h-full flex flex-col gap-2 p-2.5 rounded-[12px]"
      style={{
        color: palette.ink,
        background: `linear-gradient(180deg, ${palette.cardBg} 0%, #FFFFFF 42%, ${palette.cardBg} 100%)`,
        border: `1px solid ${palette.cardBorder}`,
      }}
    >
      <div className="flex justify-center shrink-0">
        <span
          className="px-3.5 py-0.5 rounded-full bg-white text-[8.5px] font-sans font-extrabold tracking-[0.06em] shadow-sm"
          style={{ color: palette.primary, border: `1.5px solid ${palette.primary}` }}
        >
          {chapter.title} · Bilgi Kartları
        </span>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-2 items-stretch">
        {cards.map((card, i) => (
          <div
            key={i}
            className="rounded-[10px] bg-white/96 p-2.5 flex flex-col justify-start gap-1.5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
            style={{ border: `1px solid ${palette.cardBorder}` }}
          >
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: i % 2 === 0 ? palette.primary : palette.waveColor }}
              />
              <h3 className="font-sans font-extrabold uppercase text-[8px] tracking-[0.06em] m-0" style={{ color: palette.primary }}>
                {card.title}
              </h3>
            </div>
            <p className="text-[8.2px] font-sans leading-[1.36] m-0" style={{ color: palette.ink }}>
              {card.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-auto grid gap-2 shrink-0 grid-cols-[1.08fr_1fr] min-h-[116px]">
        <div
          className="rounded-[10px] bg-white p-2.5 flex flex-col justify-center gap-1.5"
          style={{ border: `1.5px solid ${palette.cardBorder}` }}
        >
          <div className="flex items-center justify-between gap-1.5">
            <span className="font-sans font-extrabold text-[9.2px]" style={{ color: palette.primary }}>
              Makale Bilgileri
            </span>
            <StatMedallion value={`#${String(article.number).padStart(2, '0')}`} palette={palette} size={30} />
          </div>
          <ul className="text-[7.9px] font-sans space-y-1 leading-tight m-0 p-0 list-none" style={{ color: palette.ink }}>
            <li className="truncate"><strong>Başlık:</strong> {article.title}</li>
            <li><strong>Bölüm:</strong> {chapter.shortTitle}</li>
            <li><strong>Yazar:</strong> Dilnoza Sabirova</li>
            <li><strong>Süre:</strong> {article.readTime} dakika okuma</li>
          </ul>
        </div>
        {pCozy ? (
          <div className="rounded-[10px] overflow-hidden shadow-md h-[116px] xl:h-[126px]">
            <img src={pCozy.src} alt={pCozy.caption} className="w-full h-full object-cover object-center" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-1.5">
            {enrichment.stats.map((st, idx) => (
              <div
                key={idx}
                className="min-w-0 rounded-[9px] p-1.5 bg-white flex flex-col justify-center items-center text-center"
                style={{ border: `1px solid ${palette.cardBorder}` }}
              >
                <SmartStatValue value={st.value} color={palette.primary} />
                <div className="text-[6.6px] font-sans leading-tight mt-0.5" style={{ color: palette.mutedInk }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function renderPastelWavePage3(props: ArchetypePage3Props) {
  const { article, visual, enrichment, art, bodySizeClass } = props;
  const { palette } = art;
  // Strictly g[2] ONLY — NEVER falls back to g[0] or g[1]!
  const pWide = getUniquePhoto(visual, 2);

  return (
    <article className="min-h-full flex flex-col rounded-[12px] bg-white" style={{ color: palette.ink, border: `1px solid ${palette.cardBorder}` }}>
      {pWide ? (
        <div className="p-2.5 pb-0 shrink-0">
          <div className="relative h-[164px] xl:h-[182px] rounded-[12px] overflow-hidden">
            <img src={pWide.src} alt={pWide.caption} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent" />
            <div className="absolute inset-x-3 bottom-2.5 text-white">
              <span
                className="inline-block px-2 py-0.5 rounded-full text-[7.4px] font-sans font-extrabold uppercase tracking-[0.12em] mb-0.5"
                style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
              >
                Bilimsel Bakış
              </span>
              <h2 className="font-display font-bold text-[15px] leading-tight m-0">{enrichment.deepHeading}</h2>
            </div>
          </div>
          <p className="text-[7.6px] font-sans italic mt-1 px-1 m-0" style={{ color: palette.mutedInk }}>
            Şekil {article.number}.3 — {pWide.caption}
          </p>
        </div>
      ) : (
        <div className="p-2.5 pb-0 shrink-0">
          <div
            className="rounded-[12px] px-4 py-3 text-center"
            style={{ background: `linear-gradient(135deg, ${palette.cardBg} 0%, #FFFFFF 100%)`, border: `1px solid ${palette.cardBorder}` }}
          >
            <span
              className="inline-block px-2.5 py-0.5 rounded-full text-[7.4px] font-sans font-extrabold uppercase tracking-[0.12em] mb-1"
              style={{ backgroundColor: palette.highlight, color: palette.highlightText }}
            >
              Bilimsel Bakış
            </span>
            <h2 className="font-display font-bold text-[16px] leading-tight m-0" style={{ color: palette.primary }}>
              {enrichment.deepHeading}
            </h2>
            <p className="text-[8.4px] font-editorial italic mt-1 m-0" style={{ color: palette.mutedInk }}>
              {article.subtitle}
            </p>
          </div>
        </div>
      )}

      <div className="px-3.5 py-2 columns-2 gap-3.5 shrink-0">
        {enrichment.deepParagraphs.map((p, i) => (
          <p key={i} className={`${bodySizeClass} text-[9.5px] leading-[1.42] mb-1.5 m-0`} style={{ color: palette.ink }}>
            {p}
          </p>
        ))}
      </div>

      {/* When Page 3 has no photo, fill the visual zone with 2x2 Kavram Rehberi cards */}
      {!pWide && (
        <div className="px-3 pb-2 flex-1 flex flex-col gap-1.5">
          <div
            className="text-[7.5px] font-sans font-extrabold uppercase tracking-[0.14em] px-0.5"
            style={{ color: palette.primary }}
          >
            Temel Kavramlar Rehberi
          </div>
          <div className="flex-1 grid grid-cols-2 gap-2 items-stretch">
            {visual.pins.slice(0, 4).map((pin, idx) => (
              <div
                key={pin.number}
                className="rounded-[10px] p-2.5 flex flex-col justify-start gap-1"
                style={{
                  backgroundColor: idx % 2 === 0 ? `${palette.cardBg}AA` : '#FBF9F4',
                  border: `1px solid ${palette.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-4.5 h-4.5 rounded-full inline-flex items-center justify-center font-sans font-black text-[7.8px] shrink-0"
                    style={{ backgroundColor: palette.primary, color: '#FAF7F0' }}
                  >
                    {pin.number}
                  </span>
                  <span className="font-display font-bold text-[9.5px] leading-tight" style={{ color: palette.primary }}>
                    {pin.title}
                  </span>
                </div>
                <p className="text-[8px] font-sans leading-[1.34] m-0" style={{ color: palette.ink }}>
                  {pin.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="px-3 pb-2 grid grid-cols-4 gap-1.5 shrink-0 mt-auto">
        {enrichment.stats.map((st, i) => (
          <div
            key={i}
            className="min-w-0 rounded-[9px] px-1.5 py-2 text-center flex flex-col justify-center"
            style={{ backgroundColor: palette.cardBg }}
          >
            <SmartStatValue value={st.value} color={palette.primary} />
            <div className="text-[6.8px] font-sans leading-tight mt-0.5" style={{ color: palette.mutedInk }}>
              {st.label}
            </div>
          </div>
        ))}
      </div>

      <div className="px-3 pb-2 shrink-0">
        <div
          className="rounded-[10px] px-3 py-2 text-center"
          style={{ backgroundColor: `${palette.cardBg}88`, border: `1px solid ${palette.cardBorder}` }}
        >
          <blockquote className="m-0 font-editorial italic font-semibold text-[10.8px] leading-snug" style={{ color: palette.primary }}>
            “{article.quote}”
          </blockquote>
        </div>
      </div>

      <WaveFooterBand primaryColor={palette.waveColor} accentColor={palette.highlight} height={24} />
    </article>
  );
}

function renderPastelWavePage4(props: ArchetypePage4Props) {
  const { article, visual, enrichment, art, bodySizeClass, nextArticle, nextVisual, onNextArticle } = props;
  const { palette } = art;
  // Strictly g[3] ONLY — NEVER repeats P1 (g[0]), P2 (g[1]), or P3 (g[2])!
  const pClosing = getUniquePhoto(visual, 3);
  const secLast = article.sections[article.sections.length - 1];

  return (
    <article className="min-h-full flex flex-col rounded-[12px] bg-white" style={{ color: palette.ink, border: `1px solid ${palette.cardBorder}` }}>
      <div className="p-2.5 flex-1 flex flex-col gap-2.5">
        {pClosing && (
          <figure className="m-0 shrink-0">
            <div className="h-[144px] xl:h-[160px] rounded-[10px] overflow-hidden shadow-sm">
              <img src={pClosing.src} alt={pClosing.caption} className="w-full h-full object-cover object-center" />
            </div>
            <figcaption className="text-[7.4px] font-sans italic mt-1 px-0.5" style={{ color: palette.mutedInk }}>
              {pClosing.caption}
            </figcaption>
          </figure>
        )}

        <div className="text-center shrink-0">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[7.5px] font-sans font-extrabold uppercase tracking-[0.12em]"
            style={{ backgroundColor: palette.cardBg, color: palette.primary }}
          >
            Okuma Özeti ve Kapanış
          </span>
          <h2 className="font-display font-bold text-[15.5px] leading-tight mt-1 m-0" style={{ color: palette.primary }}>
            {secLast?.heading ?? 'Sonuç'}
          </h2>
        </div>

        <div className="flex flex-col gap-1.5 shrink-0">
          {safeParagraphs(secLast, 2).map((p, i) => (
            <p key={i} className={`${bodySizeClass} text-[9.6px] leading-[1.42] m-0`} style={{ color: palette.ink }}>
              {p}
            </p>
          ))}
        </div>

        {/* Rich editorial modules when Page 4 has no photo — eliminates empty half-page voids! */}
        {!pClosing && (
          <>
            <div className="grid grid-cols-2 gap-2 shrink-0 items-stretch">
              <div
                className="rounded-[10px] p-2.5 flex flex-col gap-1"
                style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
              >
                <div className="font-sans font-extrabold text-[7.8px] uppercase tracking-[0.1em]" style={{ color: palette.primary }}>
                  {enrichment.sideArticle.title}
                </div>
                <p className="text-[8.1px] font-sans leading-[1.36] m-0" style={{ color: palette.ink }}>
                  {enrichment.sideArticle.body}
                </p>
              </div>
              <div
                className="rounded-[10px] p-2.5 flex flex-col gap-1"
                style={{ backgroundColor: '#FBF5E6', border: `1px solid ${palette.highlight}88` }}
              >
                <div className="font-sans font-extrabold text-[7.8px] uppercase tracking-[0.1em]" style={{ color: palette.primary }}>
                  {enrichment.secondSideArticle.title}
                </div>
                <p className="text-[8.1px] font-sans leading-[1.36] m-0" style={{ color: palette.ink }}>
                  {enrichment.secondSideArticle.body}
                </p>
              </div>
            </div>

            <div
              className="rounded-[10px] p-2.5 flex flex-col gap-1.5 shrink-0 bg-white"
              style={{ border: `1px solid ${palette.cardBorder}` }}
            >
              <div className="font-sans font-extrabold text-[7.8px] uppercase tracking-[0.12em]" style={{ color: palette.primary }}>
                Bir Bakışta Öne Çıkanlar
              </div>
              <div className="space-y-1.5">
                {article.didYouKnow.slice(0, 3).map((fact, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[8.1px] font-sans leading-[1.34]">
                    <span
                      className="w-4 h-4 rounded-full inline-flex items-center justify-center font-sans font-black text-[7.4px] shrink-0 mt-0.5"
                      style={{ backgroundColor: palette.primary, color: '#FAF7F0' }}
                    >
                      {idx + 1}
                    </span>
                    <span>{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className={`grid gap-2 shrink-0 ${!pClosing ? 'grid-cols-[1.15fr_1fr] items-stretch' : 'grid-cols-1'}`}>
          <div
            className="rounded-[10px] p-2.5 flex flex-col justify-center"
            style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
          >
            <div className="font-sans font-extrabold text-[8px] uppercase tracking-[0.12em] mb-0.5" style={{ color: palette.primary }}>
              Günlük Hayattan Gözlem
            </div>
            <p className="text-[8.2px] font-sans leading-[1.36] m-0">{enrichment.observationTip}</p>
          </div>
          {!pClosing && (
            <div
              className="rounded-[10px] p-2.5 flex flex-col justify-center text-center"
              style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
            >
              <blockquote className="m-0 font-editorial italic font-semibold text-[10px] leading-[1.34]">
                “{article.quote}”
              </blockquote>
            </div>
          )}
        </div>

        <div className="mt-auto shrink-0">
          <NextArticleMiniCard
            nextArticle={nextArticle}
            nextVisual={nextVisual}
            palette={palette}
            onNextArticle={onNextArticle}
          />
        </div>
      </div>

      <WaveFooterBand primaryColor={palette.waveColor} accentColor={palette.cardBg} height={24} />
    </article>
  );
}

/* =====================================================================
   ARCHETYPE 3: MODERN-BENTO (inspired by muzik_ve_beyin.pdf)
   STRICT 1-PHOTO-PER-PAGE: P1=g[0], P2=g[1], P3=g[2], P4=g[3] — ZERO repeats!
   ===================================================================== */

function renderModernBentoPage1(ctx: EditorialPageContext) {
  const { article, chapter, visual, enrichment, art, bodySizeClass } = ctx;
  const { palette } = art;
  const p0 = getUniquePhoto(visual, 0);
  const sec0 = article.sections[0];
  const sec1 = article.sections[1];

  return (
    <article className="min-h-full flex flex-col rounded-[10px] bg-white" style={{ color: palette.ink }}>
      {/* Top Hero: Bold Left Headline + Seamlessly Masked Right Photo (g[0]) */}
      <div className="relative h-[142px] xl:h-[156px] w-full shrink-0 overflow-hidden px-3.5 pt-2.5 rounded-t-[10px]">
        {p0 && (
          <div
            className="absolute inset-y-0 right-0 w-[70%]"
            style={{
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 38%, black 100%)',
              maskImage: 'linear-gradient(90deg, transparent 0%, black 38%, black 100%)',
            }}
          >
            <img src={p0.src} alt={article.title} className="w-full h-full object-cover object-center" />
          </div>
        )}
        <div
          className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #FFFFFF 100%)' }}
        />

        <div className="relative z-10 w-[56%] flex flex-col gap-1">
          <span
            className="self-start inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[7.6px] font-sans font-bold uppercase tracking-[0.12em]"
            style={{ backgroundColor: palette.waveColor, color: '#FAF7F0' }}
          >
            {chapter.shortTitle}
          </span>
          <h1
            className="font-display font-black text-[19.5px] xl:text-[22px] leading-[1.06] tracking-[-0.015em] m-0"
            style={{ color: palette.waveColor }}
          >
            {article.title}
          </h1>
          <p className="font-editorial italic font-bold text-[10.2px] leading-snug m-0" style={{ color: palette.ink }}>
            {article.subtitle}
          </p>
        </div>
      </div>

      {/* Main Content sized cleanly so full bottom band + wave footer stay visible */}
      <div className="flex-1 px-3.5 pb-1.5 flex flex-col gap-2">
        <div
          className="rounded-[12px] p-2 flex items-center gap-2.5 shrink-0"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          {/* Crisp typographic medallion — zero duplicate hero image! */}
          <StatMedallion value={enrichment.stats[0].value} palette={palette} size={56} />
          <div className="min-w-0 flex-1">
            <div className="font-display font-bold text-[11px] leading-tight" style={{ color: palette.waveColor }}>
              {enrichment.stats[0].label}
            </div>
            <p className="text-[8.1px] font-sans leading-[1.34] m-0 mt-0.5" style={{ color: palette.ink }}>
              {sec0?.paragraphs[0]}
            </p>
          </div>
        </div>

        <div className="columns-2 gap-3.5 flex-1">
          {sec0?.paragraphs[1] && (
            <p className={`${bodySizeClass} text-[9.6px] leading-[1.42] mb-1.5 m-0`}>{sec0.paragraphs[1]}</p>
          )}
          {sec1?.heading && (
            <h3
              className="font-display font-bold text-[10.5px] leading-snug mb-0.5 mt-1 break-after-avoid"
              style={{ color: palette.waveColor }}
            >
              {sec1.heading}
            </h3>
          )}
          {safeParagraphs(sec1, 2).map((p, i) => (
            <p key={i} className={`${bodySizeClass} text-[9.6px] leading-[1.42] mb-1.5 m-0`}>
              {p}
            </p>
          ))}
        </div>

        <div className="mt-auto grid grid-cols-[1.28fr_1fr] gap-2 shrink-0">
          <div
            className="rounded-[10px] p-2 text-white flex flex-col justify-center"
            style={{ backgroundColor: palette.waveColor }}
          >
            <div className="text-[7px] font-sans font-bold uppercase tracking-[0.14em]" style={{ color: palette.highlight }}>
              {enrichment.sideArticle.title}
            </div>
            <p className="text-[7.9px] font-sans leading-[1.32] m-0 mt-0.5 opacity-95">
              {enrichment.sideArticle.body}
            </p>
          </div>
          <div
            className="rounded-[10px] p-2 flex flex-col justify-center"
            style={{ backgroundColor: '#FBF5E6', border: `1px solid ${palette.highlight}` }}
          >
            <blockquote className="m-0 font-editorial italic font-bold text-[10.2px] leading-[1.3]" style={{ color: palette.waveColor }}>
              “{article.quote}”
            </blockquote>
          </div>
        </div>
      </div>

      <WaveFooterBand primaryColor={palette.waveColor} accentColor={palette.highlight} height={22} />
    </article>
  );
}

function renderModernBentoPage2(ctx: EditorialPageContext) {
  const { article, visual, enrichment, art } = ctx;
  const { palette } = art;
  // Strictly g[1] ONLY — g[2] is reserved for Page 3 and g[3] for Page 4!
  const pHeader = getUniquePhoto(visual, 1);

  return (
    <article className="min-h-full flex flex-col rounded-[10px] bg-white" style={{ color: palette.ink }}>
      {/* Asymmetric Headline + Unique Header Photo g[1] */}
      <div className={`px-3.5 pt-2.5 pb-2 grid gap-3 items-center shrink-0 ${pHeader ? 'grid-cols-[1.12fr_1fr]' : 'grid-cols-1'}`}>
        <div className="min-w-0">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[7.4px] font-sans font-bold uppercase tracking-[0.12em] mb-1"
            style={{ backgroundColor: palette.cardBg, color: palette.waveColor }}
          >
            Öne Çıkan Detaylar
          </span>
          <h2 className="font-display font-black text-[16.5px] leading-[1.08] m-0" style={{ color: palette.waveColor }}>
            {article.sections[1]?.heading ?? article.title}
          </h2>
          <p className="font-editorial italic text-[9px] leading-snug m-0 mt-0.5" style={{ color: palette.mutedInk }}>
            {visual.infographicSubtitle}
          </p>
        </div>
        {pHeader && (
          <div className="h-[84px] xl:h-[92px] rounded-[11px] overflow-hidden shadow-md">
            <img src={pHeader.src} alt={pHeader.caption} className="w-full h-full object-cover object-center" />
          </div>
        )}
      </div>

      {/* Balanced 2×2 Rounded Bento Grid — every card visually distinct! */}
      <div className="flex-1 px-3.5 pb-2 grid grid-cols-2 gap-2.5 items-stretch">
        {/* Card 1: Tinted — prose + crisp summary highlight (g[2] reserved for P3!) */}
        <div
          className="rounded-[12px] p-2.5 flex flex-col gap-2"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          <div className="shrink-0">
            <h3 className="font-display font-bold text-[11px] leading-tight m-0 mb-1" style={{ color: palette.waveColor }}>
              {article.sections[2]?.heading ?? 'Bilimsel Açıklama'}
            </h3>
            <p className="text-[8.3px] font-sans leading-[1.38] m-0">
              {article.sections[2]?.paragraphs[0] ?? enrichment.deepParagraphs[0]}
            </p>
          </div>
          <div className="mt-auto rounded-[8px] p-2 bg-white/90 border border-black/8">
            <div className="text-[7px] font-sans font-extrabold uppercase tracking-[0.1em]" style={{ color: palette.waveColor }}>
              Özet Nokta
            </div>
            <p className="text-[7.9px] font-sans leading-snug m-0 mt-0.5">{enrichment.sideArticle.body}</p>
          </div>
        </div>

        {/* Card 2: Warm Cream — typographic medallion + crisp metric bar (g[3] reserved for P4!) */}
        <div
          className="rounded-[12px] p-2.5 flex flex-col gap-2"
          style={{ backgroundColor: '#FBF5E6', border: `1px solid ${palette.highlight}88` }}
        >
          <div className="flex items-center gap-2 shrink-0">
            <StatMedallion value={enrichment.stats[2].value} palette={palette} size={48} />
            <div className="min-w-0">
              <div className="font-sans font-extrabold text-[8px] uppercase tracking-[0.08em]" style={{ color: palette.waveColor }}>
                {enrichment.secondSideArticle.title}
              </div>
              <div className="text-[7.4px] font-sans font-semibold leading-tight mt-0.5" style={{ color: palette.mutedInk }}>
                {enrichment.stats[2].label}
              </div>
            </div>
          </div>
          <p className="text-[8.3px] font-sans leading-[1.38] m-0">{enrichment.secondSideArticle.body}</p>
          <div
            className="mt-auto rounded-[8px] px-2.5 py-1.5 flex items-center justify-between gap-2 shrink-0 bg-white/85"
            style={{ border: `1px solid ${palette.highlight}66` }}
          >
            <span className="text-[7.3px] font-sans font-bold uppercase tracking-[0.08em]" style={{ color: palette.mutedInk }}>
              {enrichment.stats[0].label}
            </span>
            <span className="font-display font-black text-[12px] shrink-0" style={{ color: palette.waveColor }}>
              {enrichment.stats[0].value}
            </span>
          </div>
        </div>

        {/* Card 3: Warm Cream — checklist */}
        <div
          className="rounded-[12px] p-2.5 flex flex-col gap-2"
          style={{ backgroundColor: '#FBF5E6', border: `1px solid ${palette.cardBorder}` }}
        >
          <h3 className="font-display font-bold text-[11px] leading-tight m-0 shrink-0" style={{ color: palette.waveColor }}>
            Öne Çıkan Bulgular
          </h3>
          <ul className="space-y-1.5 m-0 p-0 list-none">
            {article.didYouKnow.map((fact, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-[8.1px] font-sans leading-[1.34]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: palette.waveColor }} />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
          <div
            className="mt-auto rounded-[8px] px-2.5 py-1.5 flex items-center justify-between gap-2 shrink-0"
            style={{ backgroundColor: palette.cardBg }}
          >
            <span className="text-[7.4px] font-sans font-bold uppercase tracking-[0.08em]" style={{ color: palette.waveColor }}>
              {enrichment.stats[3].label}
            </span>
            <span className="font-display font-black text-[12px] shrink-0" style={{ color: palette.waveColor }}>
              {enrichment.stats[3].value}
            </span>
          </div>
        </div>

        {/* Card 4: Deep Navy/Dark — pure bold editorial design (ZERO repeated photo!) */}
        <div
          className="rounded-[12px] p-2.5 flex flex-col gap-2 text-white"
          style={{ backgroundColor: palette.waveColor }}
        >
          <div className="shrink-0">
            <div className="text-[7.2px] font-sans font-bold uppercase tracking-[0.14em]" style={{ color: palette.highlight }}>
              Araştırma Notu
            </div>
            <div className="font-display font-black text-[20px] leading-tight mt-0.5" style={{ color: palette.highlight }}>
              {enrichment.stats[1].value}
            </div>
            <div className="text-[8px] font-sans font-semibold opacity-92">
              {enrichment.stats[1].label}
            </div>
          </div>
          <p className="text-[8.1px] font-sans leading-[1.36] opacity-92 m-0">{enrichment.observationTip}</p>
          <div className="mt-auto pt-2 border-t border-white/20">
            <blockquote
              className="m-0 font-editorial italic text-[10px] leading-[1.32]"
              style={{ color: palette.highlight }}
            >
              “{article.quote}”
            </blockquote>
          </div>
        </div>
      </div>

      <WaveFooterBand primaryColor={palette.waveColor} accentColor={palette.highlight} height={22} />
    </article>
  );
}

function renderModernBentoPage3(props: ArchetypePage3Props) {
  const { article, visual, enrichment, art, bodySizeClass } = props;
  const { palette } = art;
  // Strictly g[2] ONLY — NEVER repeats P1 (g[0]), P2 (g[1]), or P4 (g[3])!
  const pSide = getUniquePhoto(visual, 2);

  return (
    <article className="min-h-full flex flex-col rounded-[10px] bg-white" style={{ color: palette.ink }}>
      <div className="px-3.5 pt-3 grid gap-2.5 items-stretch shrink-0 grid-cols-[1.12fr_1fr]">
        <div className="flex flex-col justify-center gap-1.5 min-w-0">
          <span
            className="self-start px-2.5 py-0.5 rounded-full text-[7.4px] font-sans font-bold uppercase tracking-[0.12em]"
            style={{ backgroundColor: palette.waveColor, color: palette.highlight }}
          >
            Derin Analiz
          </span>
          <h2 className="font-display font-black text-[16.5px] leading-[1.08] m-0" style={{ color: palette.waveColor }}>
            {enrichment.deepHeading}
          </h2>
          <p className={`${bodySizeClass} text-[9.6px] leading-[1.42] m-0`}>{enrichment.deepParagraphs[0]}</p>
        </div>
        {pSide ? (
          <div className="rounded-[12px] overflow-hidden shadow-md min-h-[152px]">
            <img src={pSide.src} alt={pSide.caption} className="w-full h-full object-cover object-center" />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div
              className="flex-1 rounded-[12px] p-3 flex flex-col justify-center text-white"
              style={{ backgroundColor: palette.waveColor }}
            >
              <div className="text-[7px] font-sans font-bold uppercase tracking-[0.14em]" style={{ color: palette.highlight }}>
                {enrichment.stats[0].label}
              </div>
              <SmartStatValue value={enrichment.stats[0].value} color={palette.highlight} className="text-[17px] mt-0.5" />
            </div>
            <div
              className="flex-1 rounded-[12px] p-3 flex flex-col justify-center"
              style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
            >
              <div className="text-[7px] font-sans font-bold uppercase tracking-[0.14em]" style={{ color: palette.mutedInk }}>
                {enrichment.stats[1].label}
              </div>
              <SmartStatValue value={enrichment.stats[1].value} color={palette.waveColor} className="text-[16px] mt-0.5" />
            </div>
          </div>
        )}
      </div>

      <div className="px-3.5 py-2.5 grid grid-cols-[1.24fr_1fr] gap-2.5 shrink-0">
        <div className="rounded-[12px] p-3 text-white flex flex-col justify-start" style={{ backgroundColor: palette.waveColor }}>
          <div className="text-[7.2px] font-sans font-bold uppercase tracking-[0.14em]" style={{ color: palette.highlight }}>
            Yakından Bakalım
          </div>
          <p className="text-[8.4px] font-sans leading-[1.36] opacity-95 m-0 mt-1">
            {enrichment.deepParagraphs[1] ?? enrichment.sideArticle.body}
          </p>
        </div>
        <div
          className="rounded-[12px] p-3 flex flex-col justify-center"
          style={{ backgroundColor: '#FBF5E6', border: `1px solid ${palette.highlight}` }}
        >
          <blockquote className="m-0 font-editorial italic font-bold text-[11px] leading-[1.34]" style={{ color: palette.waveColor }}>
            “{article.quote}”
          </blockquote>
        </div>
      </div>

      <div className="flex-1 px-3.5 pb-2.5 flex flex-col">
        <div
          className="flex-1 rounded-[12px] overflow-hidden grid grid-cols-[1.2fr_1fr] items-stretch"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          <div className="p-3 flex flex-col justify-center gap-2">
            <div>
              <div className="font-display font-black text-[15px] leading-tight" style={{ color: palette.waveColor }}>
                {enrichment.stats[3].value}
              </div>
              <div className="text-[7.6px] font-sans font-bold uppercase tracking-[0.08em]" style={{ color: palette.mutedInk }}>
                {enrichment.stats[3].label}
              </div>
            </div>
            <p className="text-[8.5px] font-sans leading-[1.38] m-0">
              {enrichment.deepParagraphs[2] ?? enrichment.observationTip}
            </p>
          </div>
          <div
            className="p-3 flex flex-col justify-center gap-1.5"
            style={{ backgroundColor: '#FBF5E6', borderLeft: `1px solid ${palette.cardBorder}` }}
          >
            <div className="text-[7.2px] font-sans font-extrabold uppercase tracking-[0.12em]" style={{ color: palette.waveColor }}>
              Öne Çıkan İpuçları
            </div>
            {visual.pins.slice(0, 3).map((pin) => (
              <div key={pin.number} className="flex items-start gap-1.5 text-[7.9px] font-sans leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: palette.waveColor }} />
                <span><strong>{pin.title}:</strong> {pin.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <WaveFooterBand primaryColor={palette.waveColor} accentColor={palette.highlight} height={22} />
    </article>
  );
}

function renderModernBentoPage4(props: ArchetypePage4Props) {
  const { article, visual, enrichment, art, bodySizeClass, nextArticle, nextVisual, onNextArticle } = props;
  const { palette } = art;
  // Strictly g[3] ONLY — NEVER repeats P1 (g[0]), P2 (g[1]), or P3 (g[2])!
  const pLife = getUniquePhoto(visual, 3);
  const secLast = article.sections[article.sections.length - 1];

  return (
    <article className="min-h-full flex flex-col rounded-[10px] bg-white" style={{ color: palette.ink }}>
      <div className="px-3.5 pt-3 grid gap-2.5 shrink-0 grid-cols-[1fr_1.15fr] items-stretch">
        {pLife ? (
          <div className="rounded-[12px] overflow-hidden shadow-md min-h-[146px]">
            <img src={pLife.src} alt={pLife.caption} className="w-full h-full object-cover object-center" />
          </div>
        ) : (
          <div
            className="rounded-[12px] p-2.5 flex flex-col justify-center gap-1.5"
            style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
          >
            <div className="text-[7.2px] font-sans font-extrabold uppercase tracking-[0.12em]" style={{ color: palette.waveColor }}>
              Bir Bakışta Bulgular
            </div>
            <ul className="space-y-1.5 m-0 p-0 list-none">
              {article.didYouKnow.slice(0, 3).map((fact, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-[7.8px] font-sans leading-[1.3]">
                  <CheckCircle2 className="w-3 h-3 shrink-0 mt-0.5" style={{ color: palette.waveColor }} />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div
          className="rounded-[12px] p-3 flex flex-col justify-center gap-1"
          style={{ backgroundColor: '#FBF5E6', border: `1px solid ${palette.highlight}88` }}
        >
          <div className="text-[7.5px] font-sans font-extrabold uppercase tracking-[0.12em]" style={{ color: palette.waveColor }}>
            {secLast?.heading ?? 'Sonuç'}
          </div>
          <p className={`${bodySizeClass} text-[9.6px] leading-[1.42] m-0`}>{secLast?.paragraphs[0]}</p>
        </div>
      </div>

      <div className="flex-1 px-3.5 py-2.5 grid grid-cols-2 gap-2.5 items-stretch">
        <div
          className="rounded-[12px] p-2.5 flex flex-col gap-2"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          <div className="font-display font-bold text-[11px]" style={{ color: palette.waveColor }}>
            {enrichment.secondSideArticle.title}
          </div>
          <p className="text-[8.3px] font-sans leading-[1.38] m-0">{enrichment.secondSideArticle.body}</p>
          <div className="mt-auto rounded-[8px] p-2 bg-white/85 border border-black/8">
            <div className="text-[7px] font-sans font-extrabold uppercase tracking-[0.1em]" style={{ color: palette.waveColor }}>
              {enrichment.sideArticle.title}
            </div>
            <p className="text-[7.8px] font-sans leading-snug m-0 mt-0.5">{enrichment.sideArticle.body}</p>
          </div>
        </div>

        <div
          className="rounded-[12px] p-2.5 flex flex-col gap-2"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          <div className="font-display font-bold text-[11px]" style={{ color: palette.waveColor }}>
            Özet Notlar
          </div>
          <ul className="space-y-1.5 m-0 p-0 list-none">
            {enrichment.stats.map((st, i) => (
              <li key={i} className="flex items-start gap-1.5 text-[8.1px] font-sans leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: palette.waveColor }} />
                <span>
                  <strong>{st.value}</strong> — {st.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-auto text-[7.9px] font-sans leading-[1.34] m-0 pt-1.5 border-t" style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}>
            {enrichment.observationTip}
          </p>
        </div>
      </div>

      <div className="mt-auto p-3 flex flex-col gap-2 text-white shrink-0 rounded-b-[10px]" style={{ backgroundColor: palette.waveColor }}>
        <blockquote
          className="m-0 font-editorial italic text-[11.5px] leading-[1.32] text-center py-0.5"
          style={{ color: palette.highlight }}
        >
          “{article.quote}”
        </blockquote>
        <NextArticleMiniCard
          nextArticle={nextArticle}
          nextVisual={nextVisual}
          palette={palette}
          onNextArticle={onNextArticle}
          dark
        />
      </div>
    </article>
  );
}

/* =====================================================================
   ARCHETYPE 4: GALLERY-BLEED (inspired by Spotted Owl fine-art spread)
   Left page = 100% edge-to-edge full-bleed photo; ZERO duplicates!
   ===================================================================== */

function renderGalleryBleedPage1(ctx: EditorialPageContext) {
  const { article, chapter, visual, art } = ctx;
  const p0 = getUniquePhoto(visual, 0);
  return (
    <figure className="relative m-0 w-full h-full overflow-hidden">
      {p0 && <img src={p0.src} alt={p0.caption} className="w-full h-full object-cover object-center" />}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/76 via-black/30 to-transparent pointer-events-none" />
      <figcaption className="absolute inset-x-5 bottom-4 text-white/95 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <div
            className="text-[7.5px] font-sans uppercase tracking-[0.22em] font-semibold mb-0.5"
            style={{ color: art.palette.highlight }}
          >
            {chapter.title} · Levha {article.number}.1
          </div>
          {p0 && (
            <p className="m-0 font-editorial italic text-[10.8px] leading-snug max-w-[88%]">
              {p0.caption}
            </p>
          )}
        </div>
        <span className="font-display text-[12px] font-semibold tabular-nums shrink-0 opacity-90">
          {String(article.number).padStart(2, '0')}
        </span>
      </figcaption>
    </figure>
  );
}

function renderGalleryBleedPage2(ctx: EditorialPageContext) {
  const { article, chapter, art, bodySizeClass } = ctx;
  const { palette } = art;
  const sec0 = article.sections[0];
  const sec1 = article.sections[1];
  const { first, rest } = splitDropCap(sec0?.paragraphs[0] ?? article.subtitle);

  return (
    <article
      className="min-h-full flex flex-col justify-center items-center text-center px-3 py-2 gap-4"
      style={{ color: palette.ink }}
    >
      <div className="max-w-[88%] flex flex-col items-center gap-1.5 shrink-0">
        <div className="text-[7.8px] font-sans font-semibold uppercase tracking-[0.26em]" style={{ color: palette.secondary }}>
          {chapter.shortTitle}
        </div>
        <h1
          className="font-display font-bold text-[22px] xl:text-[24px] leading-[1.12] tracking-[-0.01em] m-0"
          style={{ color: palette.primary }}
        >
          {article.title}
        </h1>
        <p className="font-sans uppercase tracking-[0.18em] text-[8px] font-semibold leading-relaxed m-0" style={{ color: palette.mutedInk }}>
          {article.subtitle}
        </p>

        <blockquote className="m-0 mt-1 font-editorial italic text-[11.2px] leading-[1.44] max-w-[92%]" style={{ color: palette.ink }}>
          “{article.quote}”
        </blockquote>

        <span aria-hidden="true" className="w-12 h-px my-1" style={{ backgroundColor: palette.primary, opacity: 0.45 }} />
      </div>

      <div className="max-w-[90%] text-left flex flex-col gap-2">
        <p className={`${bodySizeClass} leading-[1.58] m-0`} style={{ color: palette.ink }}>
          <span
            className="float-left mr-2 mt-0.5 font-display text-[2.85rem] font-normal leading-[0.76]"
            style={{ color: palette.primary }}
          >
            {first}
          </span>
          {rest}
        </p>
        {sec0?.paragraphs[1] && (
          <p className={`${bodySizeClass} leading-[1.58] m-0`} style={{ color: palette.ink }}>
            {sec0.paragraphs[1]}
          </p>
        )}
        {sec1?.paragraphs[0] && (
          <p className={`${bodySizeClass} leading-[1.58] m-0`} style={{ color: palette.ink }}>
            {sec1.paragraphs[0]}
          </p>
        )}
      </div>

      <div
        className="w-[90%] pt-2 border-t flex items-center justify-between text-[7.6px] font-sans uppercase tracking-[0.16em] shrink-0"
        style={{ borderColor: palette.cardBorder, color: palette.mutedInk }}
      >
        <span>{art.stampLabel}</span>
        <span>{article.readTime} dk okuma</span>
      </div>
    </article>
  );
}

function renderGalleryBleedPage3(props: ArchetypePage3Props) {
  const { article, visual, enrichment, art, bodySizeClass } = props;
  const { palette } = art;
  // Strictly g[1] ONLY — NEVER falls back to g[0]!
  const pPlate = getUniquePhoto(visual, 1);

  return (
    <article className="min-h-full flex flex-col gap-2.5 px-1 py-1" style={{ color: palette.ink }}>
      {pPlate ? (
        <figure className="m-0 shrink-0 flex flex-col">
          <div className="h-[220px] xl:h-[246px] w-full overflow-hidden" style={{ border: `1px solid ${palette.cardBorder}` }}>
            <img src={pPlate.src} alt={pPlate.caption} className="w-full h-full object-cover object-center" />
          </div>
          <figcaption className="mt-1.5 font-editorial italic text-[9.5px] leading-snug shrink-0" style={{ color: palette.mutedInk }}>
            Levha {article.number}.2 — {pPlate.caption}
          </figcaption>
        </figure>
      ) : (
        <div
          className="p-4 shrink-0 flex flex-col gap-3"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          <blockquote className="m-0 font-editorial italic text-[13.5px] leading-[1.42] text-center" style={{ color: palette.primary }}>
            “{article.quote}”
          </blockquote>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t" style={{ borderColor: palette.cardBorder }}>
            <div>
              <h3 className="font-display font-bold text-[10.5px] m-0 mb-1" style={{ color: palette.primary }}>
                {enrichment.sideArticle.title}
              </h3>
              <p className="text-[8.4px] font-sans leading-[1.38] m-0">{enrichment.sideArticle.body}</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-[10.5px] m-0 mb-1" style={{ color: palette.primary }}>
                {enrichment.secondSideArticle.title}
              </h3>
              <p className="text-[8.4px] font-sans leading-[1.38] m-0">{enrichment.secondSideArticle.body}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-4 border-y py-2 shrink-0" style={{ borderColor: palette.cardBorder }}>
        {enrichment.stats.map((st, idx) => (
          <div
            key={idx}
            className="min-w-0 px-2 text-center border-r last:border-r-0"
            style={{ borderColor: palette.cardBorder }}
          >
            <SmartStatValue value={st.value} color={palette.primary} />
            <div className="text-[7px] font-sans uppercase tracking-[0.08em] leading-tight mt-0.5" style={{ color: palette.mutedInk }}>
              {st.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1">
        <h2 className="font-display font-semibold text-[14.5px] mb-1.5 tracking-[-0.01em] m-0" style={{ color: palette.primary }}>
          {enrichment.deepHeading}
        </h2>
        <div className="columns-2 gap-3.5">
          {enrichment.deepParagraphs.map((p, i) => (
            <p key={i} className={`${bodySizeClass} mb-2 m-0 leading-[1.54]`} style={{ color: palette.ink }}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

function renderGalleryBleedPage4(props: ArchetypePage4Props) {
  const { article, visual, enrichment, art, bodySizeClass, nextArticle, nextVisual, onNextArticle } = props;
  const { palette } = art;
  // Strictly g[2] ONLY — NEVER repeats P1 (g[0]) or P3 (g[1])!
  const pThird = getUniquePhoto(visual, 2);
  const secLast = article.sections[article.sections.length - 1];

  return (
    <article className="min-h-full flex flex-col gap-2.5 px-1 py-1" style={{ color: palette.ink }}>
      <div className="grid gap-3 shrink-0 items-stretch grid-cols-[1fr_1.12fr]">
        {pThird ? (
          <figure className="m-0 flex flex-col">
            <div className="h-[188px] xl:h-[206px] overflow-hidden" style={{ border: `1px solid ${palette.cardBorder}` }}>
              <img src={pThird.src} alt={pThird.caption} className="w-full h-full object-cover object-center" />
            </div>
            <figcaption className="text-[7.4px] font-editorial italic mt-1 shrink-0" style={{ color: palette.mutedInk }}>
              {pThird.caption}
            </figcaption>
          </figure>
        ) : (
          <div
            className="p-3.5 flex flex-col justify-between gap-2"
            style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
          >
            <div className="text-[7.5px] font-sans font-bold uppercase tracking-[0.18em]" style={{ color: palette.secondary }}>
              Öne Çıkan Görüş
            </div>
            <blockquote className="m-0 font-editorial italic text-[12.5px] leading-[1.38]" style={{ color: palette.primary }}>
              “{article.quote}”
            </blockquote>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t" style={{ borderColor: palette.cardBorder }}>
              {enrichment.stats.slice(0, 2).map((st, idx) => (
                <div key={idx} className="min-w-0">
                  <SmartStatValue value={st.value} color={palette.primary} />
                  <div className="text-[6.8px] font-sans leading-tight mt-0.5" style={{ color: palette.mutedInk }}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col justify-center gap-2">
          <div className="text-[8px] font-sans font-bold uppercase tracking-[0.2em]" style={{ color: palette.primary }}>
            Saha Notları
          </div>
          <ol className="m-0 p-0 list-none space-y-2">
            {article.didYouKnow.map((fact, idx) => (
              <li key={idx} className="flex items-start gap-2 text-[8.4px] font-sans leading-[1.36]">
                <span className="font-display font-bold text-[10.5px] leading-none mt-0.5 shrink-0" style={{ color: palette.primary }}>
                  0{idx + 1}
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t pt-2.5 shrink-0" style={{ borderColor: palette.cardBorder }}>
        <div>
          <h3 className="font-display font-bold text-[11px] m-0 mb-1" style={{ color: palette.primary }}>
            {enrichment.sideArticle.title}
          </h3>
          <p className="text-[8.3px] font-sans leading-[1.38] m-0">{enrichment.sideArticle.body}</p>
        </div>
        <div>
          <h3 className="font-display font-bold text-[11px] m-0 mb-1" style={{ color: palette.primary }}>
            {enrichment.secondSideArticle.title}
          </h3>
          <p className="text-[8.3px] font-sans leading-[1.38] m-0">{enrichment.secondSideArticle.body}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="font-display font-semibold text-[13.5px] m-0" style={{ color: palette.primary }}>
          {secLast?.heading ?? 'Son Söz'}
        </h2>
        <p className={`${bodySizeClass} m-0`}>{secLast?.paragraphs[0]}</p>
        <div
          className="px-3 py-2 rounded-[6px]"
          style={{ backgroundColor: palette.cardBg, border: `1px solid ${palette.cardBorder}` }}
        >
          <p className="m-0 text-[8.3px] font-editorial italic leading-snug">
            <strong>Gözlem Önerisi:</strong> {enrichment.observationTip}
          </p>
        </div>
      </div>

      <div className="mt-auto pt-1 shrink-0">
        <NextArticleMiniCard
          nextArticle={nextArticle}
          nextVisual={nextVisual}
          palette={palette}
          onNextArticle={onNextArticle}
        />
      </div>
    </article>
  );
}

/* =====================================================================
   UNIFIED ARCHETYPE DISPATCHERS
   ===================================================================== */

export function renderArchetypePage1(ctx: EditorialPageContext) {
  switch (ctx.art.archetype) {
    case 'pop-science':
      return renderPopSciencePage1(ctx);
    case 'pastel-wave':
      return renderPastelWavePage1(ctx);
    case 'modern-bento':
      return renderModernBentoPage1(ctx);
    case 'gallery-bleed':
      return renderGalleryBleedPage1(ctx);
  }
}

export function renderArchetypePage2(ctx: EditorialPageContext) {
  switch (ctx.art.archetype) {
    case 'pop-science':
      return renderPopSciencePage2(ctx);
    case 'pastel-wave':
      return renderPastelWavePage2(ctx);
    case 'modern-bento':
      return renderModernBentoPage2(ctx);
    case 'gallery-bleed':
      return renderGalleryBleedPage2(ctx);
  }
}

export function renderArchetypePage3(props: ArchetypePage3Props) {
  switch (props.art.archetype) {
    case 'pop-science':
      return renderPopSciencePage3(props);
    case 'pastel-wave':
      return renderPastelWavePage3(props);
    case 'modern-bento':
      return renderModernBentoPage3(props);
    case 'gallery-bleed':
      return renderGalleryBleedPage3(props);
  }
}

export function renderArchetypePage4(props: ArchetypePage4Props) {
  switch (props.art.archetype) {
    case 'pop-science':
      return renderPopSciencePage4(props);
    case 'pastel-wave':
      return renderPastelWavePage4(props);
    case 'modern-bento':
      return renderModernBentoPage4(props);
    case 'gallery-bleed':
      return renderGalleryBleedPage4(props);
  }
}
