import { ArrowRight } from 'lucide-react';
import type { Article } from '../../types/book';
import type { ArticlePalette } from '../../data/articleArtDirection';
import type { ArticleVisualSpec, InfographicPin } from '../../data/articleVisuals';

const FOCAL_POSITIONS = [
  'object-left-top',
  'object-center',
  'object-right-bottom',
  'object-right-top',
] as const;

/** Refined corner registration ticks in the article's unique palette (replaces repetitive SVG leaves) */
export function CornerTicks({
  palette,
  className = '',
}: {
  palette: ArticlePalette;
  className?: string;
}) {
  const c = palette.primary;
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <span
        className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l opacity-45"
        style={{ borderColor: c }}
      />
      <span
        className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r opacity-45"
        style={{ borderColor: c }}
      />
      <span
        className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l opacity-45"
        style={{ borderColor: c }}
      />
      <span
        className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r opacity-45"
        style={{ borderColor: c }}
      />
    </div>
  );
}

/** Editorial section heading styled with the article's unique topic color */
export function SectionHeading({
  children,
  accent,
  size = 'md',
  underline = false,
}: {
  children: React.ReactNode;
  accent: string;
  size?: 'sm' | 'md' | 'lg';
  underline?: boolean;
}) {
  const sizeClass =
    size === 'lg'
      ? 'text-[15.5px] xl:text-[16.5px]'
      : size === 'sm'
      ? 'text-[12px]'
      : 'text-[13.5px] xl:text-[14.5px]';
  return (
    <div
      className={`flex items-center gap-2 shrink-0 ${
        underline ? 'pb-1 border-b' : ''
      }`}
      style={underline ? { borderColor: `${accent}30` } : undefined}
    >
      <h2
        className={`font-display ${sizeClass} font-bold leading-[1.16] tracking-[-0.01em]`}
        style={{ color: accent }}
      >
        {children}
      </h2>
    </div>
  );
}

/** Main photograph with crisp overlapping caption card styled in the article palette */
export function HeroCaptionPhoto({
  src,
  alt,
  figNum,
  caption,
  palette,
  heightClass = 'h-[142px] xl:h-[164px]',
  filter = '',
  rounded = 'rounded-[4px]',
}: {
  src: string;
  alt: string;
  figNum: string;
  caption?: string;
  palette: ArticlePalette;
  heightClass?: string;
  filter?: string;
  rounded?: string;
}) {
  return (
    <figure className="relative shrink-0">
      <div
        className={`w-full ${heightClass} overflow-hidden ${rounded} shadow-[0_6px_16px_-6px_rgba(24,20,16,0.28)]`}
        style={{
          backgroundColor: palette.cardBg,
          border: `1px solid ${palette.cardBorder}`,
        }}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${filter}`}
        />
      </div>
      {caption && (
        <figcaption
          className="relative -mt-4 ml-2 mr-3 inline-block max-w-[88%] rounded-[3px] px-2 py-0.5 shadow-[0_2px_6px_rgba(24,18,12,0.14)] text-[7.6px] leading-[1.3] font-sans"
          style={{
            backgroundColor: `${palette.pageBg[0]}F5`,
            border: `1px solid ${palette.cardBorder}`,
            color: palette.ink,
          }}
        >
          <strong className="font-bold mr-1" style={{ color: palette.primary }}>
            Şekil {figNum}.
          </strong>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Dramatic full-width real photograph banner with measured scrim and white editorial title overlay */
export function HeroPhotoBand({
  src,
  alt,
  kicker,
  title,
  subtitle,
  palette,
  heightClass = 'h-[168px] xl:h-[192px]',
  filter = '',
}: {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  subtitle: string;
  palette: ArticlePalette;
  heightClass?: string;
  filter?: string;
}) {
  return (
    <figure
      className={`relative w-full ${heightClass} overflow-hidden rounded-[6px] shrink-0 shadow-[0_10px_24px_-10px_rgba(18,14,10,0.34)]`}
      style={{ backgroundColor: palette.bandBg }}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${filter}`}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${palette.bandBg}22 0%, ${palette.bandBg}88 52%, ${palette.bandBg}E6 100%)`,
        }}
      />
      <figcaption className="absolute inset-x-0 bottom-0 p-3.5 text-left">
        <p className="text-[7.5px] font-sans font-semibold tracking-[0.2em] uppercase text-white/85">
          {kicker}
        </p>
        <h1 className="font-display text-[22px] xl:text-[25px] font-bold leading-[1.06] text-white mt-0.5 text-balance drop-shadow-sm">
          {title}
        </h1>
        <p className="font-editorial italic text-[12px] xl:text-[13px] leading-[1.24] text-white/92 mt-0.5 line-clamp-2">
          {subtitle}
        </p>
      </figcaption>
    </figure>
  );
}

/** Circular real photograph portrait frame ringed by the article's unique topic palette */
export function CirclePortraitPhoto({
  src,
  alt,
  caption,
  palette,
  sizeClass = 'w-[144px] h-[144px] xl:w-[164px] xl:h-[164px]',
  filter = '',
}: {
  src: string;
  alt: string;
  caption?: string;
  palette: ArticlePalette;
  sizeClass?: string;
  filter?: string;
}) {
  return (
    <figure className="flex flex-col items-center shrink-0">
      <div
        className={`${sizeClass} rounded-full p-1.5 shadow-[0_8px_22px_-8px_rgba(24,20,16,0.3)]`}
        style={{
          border: `1.5px solid ${palette.primary}`,
          backgroundColor: palette.pageBg[0],
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${filter}`}
          />
        </div>
      </div>
      {caption && (
        <figcaption
          className="text-[7.5px] font-editorial italic text-center leading-[1.26] mt-1.5 max-w-[190px] line-clamp-2"
          style={{ color: palette.mutedInk }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Slightly tilted white-framed inset photograph */
export function PolaroidPhoto({
  src,
  alt,
  caption,
  palette,
  tilt = 'left',
  heightClass = 'h-[112px] xl:h-[126px]',
  filter = '',
}: {
  src: string;
  alt: string;
  caption?: string;
  palette?: ArticlePalette;
  tilt?: 'left' | 'right' | 'none';
  heightClass?: string;
  filter?: string;
}) {
  const rotation =
    tilt === 'left'
      ? '-rotate-[1.8deg]'
      : tilt === 'right'
      ? 'rotate-[2deg]'
      : '';
  return (
    <figure
      className={`bg-white p-[4px] rounded-[2px] shadow-[0_7px_18px_-5px_rgba(26,20,14,0.28),0_2px_5px_rgba(26,20,14,0.12)] ${rotation} transition-transform duration-300 hover:rotate-0 shrink-0`}
    >
      <div
        className={`w-full ${heightClass} overflow-hidden`}
        style={{ backgroundColor: palette?.cardBg ?? '#EBE5DA' }}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${filter}`}
        />
      </div>
      {caption && (
        <figcaption className="text-[7.1px] leading-[1.24] font-editorial italic text-[#463B32] text-center pt-1 px-0.5 line-clamp-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Topic-colored editorial banner card (clean hairline border, zero cartoon icons) */
export function DidYouKnowBanner({
  title = 'Biliyor muydunuz?',
  text,
  palette,
}: {
  title?: string;
  text: string;
  palette: ArticlePalette;
}) {
  return (
    <aside
      className="rounded-[6px] px-3 py-2 shrink-0"
      style={{
        backgroundColor: palette.cardBg,
        border: `1px solid ${palette.cardBorder}`,
      }}
    >
      <p
        className="text-[7.6px] font-sans font-bold uppercase tracking-[0.16em]"
        style={{ color: palette.primary }}
      >
        {title}
      </p>
      <p
        className="book-prose text-[9.2px] leading-[1.42] mt-0.5"
        style={{ color: palette.ink }}
      >
        {text}
      </p>
    </aside>
  );
}

/** Refined pull-quote plaque styled in the article's unique color palette */
export function QuotePlaque({
  quote,
  palette,
  compact = false,
  tinted = true,
}: {
  quote: string;
  palette: ArticlePalette;
  compact?: boolean;
  tinted?: boolean;
}) {
  return (
    <blockquote
      className={`${
        compact ? 'px-2.5 py-2' : 'px-4 py-2.5'
      } text-center flex flex-col items-center justify-center shrink-0 rounded-[5px]`}
      style={
        tinted
          ? {
              backgroundColor: palette.cardBg,
              border: `1px solid ${palette.cardBorder}`,
            }
          : {
              borderTop: `1px solid ${palette.cardBorder}`,
              borderBottom: `1px solid ${palette.cardBorder}`,
            }
      }
    >
      <span
        className="font-display text-[20px] leading-[0.65] select-none mb-0.5"
        style={{ color: palette.primary }}
        aria-hidden="true"
      >
        “
      </span>
      <p
        className={`font-editorial italic ${
          compact ? 'text-[10.8px] leading-[1.28]' : 'text-[12.4px] leading-[1.32]'
        } text-balance`}
        style={{ color: palette.ink }}
      >
        {quote}
      </p>
    </blockquote>
  );
}

/**
 * 4-step editorial sequence strip powered by REAL cropped photographs
 * (distinct secondary/tertiary photos when available, otherwise varied macro focal crops of the real hero photo).
 * ZERO drawn SVG shapes or generic Lucide icons!
 */
export function ProcessFlowStrip({
  pins,
  visual,
  palette,
  activePin,
  onSelectPin,
}: {
  pins: InfographicPin[];
  visual: ArticleVisualSpec;
  palette: ArticlePalette;
  activePin?: number;
  onSelectPin?: (n: number) => void;
}) {
  const pool = [
    visual.heroImage,
    visual.secondaryImage ?? visual.heroImage,
    visual.tertiaryImage ?? visual.secondaryImage ?? visual.heroImage,
    visual.heroImage,
  ];
  const scaleStyles = ['scale-105', 'scale-[1.35]', 'scale-[1.55]', 'scale-[1.2]'];

  return (
    <div className="shrink-0">
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-1">
        {pins.slice(0, 4).map((pin, idx) => {
          const isSelected = activePin === pin.number;
          const imgSrc = pool[idx];
          return (
            <div key={pin.number} className="contents">
              <button
                type="button"
                onClick={() => onSelectPin?.(pin.number)}
                className="group flex flex-col items-stretch text-center rounded-[5px] overflow-hidden transition-colors cursor-pointer"
                style={{
                  backgroundColor: isSelected ? palette.tintMid : palette.cardBg,
                  border: `1px solid ${isSelected ? palette.primary : palette.cardBorder}`,
                }}
              >
                <div className="w-full h-[40px] xl:h-[46px] overflow-hidden relative bg-[#E7E1D6]">
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      alt={pin.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${FOCAL_POSITIONS[idx % 4]} ${
                        imgSrc === visual.heroImage ? scaleStyles[idx] : ''
                      } transition-transform duration-300 group-hover:scale-110`}
                    />
                  )}
                  <span
                    className="absolute top-1 left-1 w-3.5 h-3.5 rounded-full text-white text-[7.5px] font-sans font-bold flex items-center justify-center leading-none tabular-nums shadow-sm"
                    style={{ backgroundColor: palette.primary }}
                  >
                    {pin.number}
                  </span>
                </div>
                <span
                  className="px-1 py-1 text-[7.3px] font-sans font-bold leading-[1.15] line-clamp-2 min-h-[22px] flex items-center justify-center"
                  style={{ color: palette.ink }}
                >
                  {pin.title}
                </span>
              </button>
              {idx < 3 && (
                <span
                  className="font-bold text-[10px] leading-none select-none self-center"
                  style={{ color: palette.primary }}
                  aria-hidden="true"
                >
                  ›
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 4 circular real-photo focal medallions styled in the article's unique color palette.
 * ZERO flat colored circles or vector shapes — every circle displays real photographic texture!
 */
export function MedallionStrip({
  title,
  pins,
  visual,
  palette,
}: {
  title: string;
  pins: InfographicPin[];
  visual: ArticleVisualSpec;
  palette: ArticlePalette;
}) {
  const pool = [
    visual.heroImage,
    visual.secondaryImage ?? visual.heroImage,
    visual.tertiaryImage ?? visual.secondaryImage ?? visual.heroImage,
    visual.secondaryImage ?? visual.heroImage,
  ];
  const zooms = ['scale-[1.15]', 'scale-[1.45]', 'scale-[1.35]', 'scale-[1.6]'];

  return (
    <div
      className="relative px-2.5 py-2 rounded-[6px] overflow-hidden shrink-0"
      style={{
        backgroundColor: palette.cardBg,
        border: `1px solid ${palette.cardBorder}`,
      }}
    >
      <p
        className="text-[7.8px] font-sans font-bold uppercase tracking-[0.14em] mb-1.5"
        style={{ color: palette.primary }}
      >
        {title}
      </p>
      <div className="grid grid-cols-4 gap-2 relative z-10">
        {pins.slice(0, 4).map((pin, idx) => {
          const src = pool[idx];
          return (
            <div key={pin.number} className="flex flex-col items-center text-center">
              <div
                className="relative w-10 h-10 xl:w-11 xl:h-11 rounded-full overflow-hidden shadow-[0_3px_8px_rgba(24,18,12,0.18)] shrink-0"
                style={{ border: `2px solid #FFFFFF`, boxShadow: `0 0 0 1px ${palette.primary}45` }}
              >
                {src && (
                  <img
                    src={src}
                    alt={pin.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${FOCAL_POSITIONS[idx % 4]} ${
                      src === visual.heroImage ? zooms[idx] : ''
                    }`}
                  />
                )}
                <span
                  className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full text-white text-[7px] font-sans font-bold flex items-center justify-center tabular-nums"
                  style={{ backgroundColor: palette.primary }}
                >
                  {pin.number}
                </span>
              </div>
              <span
                className="mt-1 text-[7.2px] font-sans font-bold leading-[1.15] line-clamp-2"
                style={{ color: palette.ink }}
              >
                {pin.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Tabular stats strip styled in the article's unique topic palette */
export function StatStrip({
  stats,
  palette,
}: {
  stats: { label: string; value: string }[];
  palette: ArticlePalette;
}) {
  return (
    <div
      className="grid grid-cols-4 gap-2 rounded-[5px] px-2.5 py-2 text-center shrink-0"
      style={{
        backgroundColor: palette.cardBg,
        border: `1px solid ${palette.cardBorder}`,
      }}
    >
      {stats.slice(0, 4).map((st, idx) => (
        <div key={idx} className="min-w-0">
          <p
            className="font-display text-[12.5px] font-bold tabular-nums leading-tight"
            style={{ color: idx % 2 === 0 ? palette.primary : palette.secondary }}
          >
            {st.value}
          </p>
          <p
            className="text-[7.5px] font-sans leading-tight mt-0.5 line-clamp-2"
            style={{ color: palette.mutedInk }}
          >
            {st.label}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Clean closing card titled "Sonuç" with topic-matched ink accent and zero cartoon leaves */
export function ConclusionCard({
  title = 'Sonuç',
  text,
  palette,
  nextArticle,
  onNextArticle,
  dark = false,
}: {
  title?: string;
  text: string;
  palette: ArticlePalette;
  nextArticle?: Article | null;
  onNextArticle?: (id: string) => void;
  dark?: boolean;
}) {
  return (
    <aside
      className="rounded-[6px] px-3.5 py-2.5 shrink-0"
      style={
        dark
          ? {
              backgroundColor: palette.bandBg,
              color: palette.bandText,
            }
          : {
              backgroundColor: palette.cardBg,
              border: `1px solid ${palette.cardBorder}`,
              color: palette.ink,
            }
      }
    >
      <h3
        className="font-display text-[13.5px] font-bold leading-tight"
        style={{ color: dark ? '#FFFFFF' : palette.primary }}
      >
        {title}
      </h3>
      <p
        className={`book-prose text-[9.2px] leading-[1.42] mt-1 ${
          dark ? 'text-white/90' : ''
        }`}
      >
        {text}
      </p>
      {nextArticle && onNextArticle && (
        <button
          type="button"
          onClick={() => onNextArticle(nextArticle.id)}
          className="mt-2 pt-1.5 w-full flex items-center justify-between gap-2 text-left group cursor-pointer border-t"
          style={{
            borderColor: dark ? 'rgba(255,255,255,0.22)' : palette.cardBorder,
          }}
        >
          <span
            className="text-[7.9px] font-sans font-bold uppercase tracking-[0.12em] truncate"
            style={{ color: dark ? 'rgba(255,255,255,0.88)' : palette.mutedInk }}
          >
            Sonraki · {String(nextArticle.number).padStart(2, '0')} {nextArticle.title}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
            style={{ color: dark ? '#FFFFFF' : palette.primary }}
          />
        </button>
      )}
    </aside>
  );
}
