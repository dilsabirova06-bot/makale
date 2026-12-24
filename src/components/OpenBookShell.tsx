import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  Info,
  List,
  Minus,
  Moon,
  Plus,
  Search,
  Sun,
} from 'lucide-react';
import type { RouteView, UserPreferences } from '../types/book';

export interface OpenBookSpreadSnapshot {
  key: string;
  leftPage: ReactNode;
  rightPage: ReactNode;
  leftPageNumber?: string | number;
  rightPageNumber?: string | number;
  leftFooterLabel?: string;
  rightFooterLabel?: string;
  leftHeaderLabel?: string;
  rightHeaderLabel?: string;
  leftBg?: string;
  rightBg?: string;
  leftSurfaceClass?: string;
  rightSurfaceClass?: string;
  leftDark?: boolean;
  rightDark?: boolean;
  leftBleed?: boolean;
  rightBleed?: boolean;
  accentColor?: string;
}

interface OpenBookShellProps {
  currentView: RouteView;
  leftPage: ReactNode;
  rightPage: ReactNode;
  mobileContent?: ReactNode;
  mobilePageKey?: string;
  leftPageNumber?: string | number;
  rightPageNumber?: string | number;
  leftFooterLabel?: string;
  rightFooterLabel?: string;
  leftHeaderLabel?: string;
  rightHeaderLabel?: string;
  leftBg?: string;
  rightBg?: string;
  leftSurfaceClass?: string;
  rightSurfaceClass?: string;
  leftDark?: boolean;
  rightDark?: boolean;
  leftBleed?: boolean;
  rightBleed?: boolean;
  mobileBg?: string;
  mobileSurfaceClass?: string;
  mobileDark?: boolean;
  mobileBleed?: boolean;
  accentColor?: string;
  turnAnim?: 'next' | 'prev' | null;
  spreadKey: string;
  spreadEnter?: 'next' | 'prev' | null;
  theme: UserPreferences['theme'];
  fontSize?: UserPreferences['fontSize'];
  showFontControls?: boolean;
  progressPercent: number;
  onNavigate: (view: RouteView) => void;
  onToggleTheme: () => void;
  onDecreaseFont?: () => void;
  onIncreaseFont?: () => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  canPrev?: boolean;
  canNext?: boolean;
  extraDeskActions?: ReactNode;
}

const BOOKMARK_TABS: { id: RouteView; label: string; shortLabel: string; icon: typeof List }[] = [
  { id: 'toc', label: 'İçindekiler', shortLabel: 'İçindekiler', icon: List },
  { id: 'reader', label: 'Okuma', shortLabel: 'Oku', icon: BookOpen },
  { id: 'library', label: 'Ara', shortLabel: 'Ara', icon: Search },
  { id: 'favorites', label: 'Favoriler', shortLabel: 'Favori', icon: Bookmark },
  { id: 'about', label: 'Hakkında', shortLabel: 'Kitap', icon: Info },
];

const FLIP_DURATION_MS = 780;
const MOBILE_FLIP_MS = 560;

interface ActiveFlip {
  dir: 'next' | 'prev';
  from: OpenBookSpreadSnapshot;
  id: number;
}

interface PageSurfaceProps {
  side: 'left' | 'right';
  content: ReactNode;
  pageNumber?: string | number;
  headerLabel: string;
  footerLabel: string;
  bg?: string;
  surfaceClass?: string;
  isDark?: boolean;
  isBleed?: boolean;
  accentColor?: string;
}

function PageSurface({
  side,
  content,
  pageNumber,
  headerLabel,
  footerLabel,
  bg,
  surfaceClass = '',
  isDark = false,
  isBleed = false,
  accentColor = '#2A3E84',
}: PageSurfaceProps) {
  if (isBleed) {
    return (
      <div
        style={bg ? { backgroundColor: bg } : undefined}
        className={`box-border relative h-full w-full min-w-0 min-h-0 overflow-hidden ${
          bg ? '' : 'paper-texture'
        } ${surfaceClass}`}
      >
        {content}
      </div>
    );
  }
  const isDarkTheme = isDark;
  return (
    <div
      style={bg ? { backgroundColor: bg } : undefined}
      className={`box-border relative h-full w-full min-w-0 min-h-0 flex flex-col justify-between pt-[5%] pb-[4.6%] ${
        side === 'left'
          ? 'pl-[8.4%] pr-[10.4%] verso-curve'
          : 'pl-[10.4%] pr-[8.4%] recto-curve'
      } ${bg ? '' : 'paper-texture'} ${surfaceClass}`}
    >
      {/* Top Running Header with centered burgundy diamond ornament */}
      <header
        className={`relative pb-1.5 mb-2.5 border-b flex items-center justify-between gap-4 text-[8.4px] tracking-[0.14em] uppercase leading-none shrink-0 font-sans ${
          isDarkTheme
            ? 'border-white/15 text-[#E8DFD2]/78'
            : 'border-[#543E28]/32 text-[#3B2E22]'
        }`}
      >
        {side === 'left' ? (
          <>
            <span className="truncate font-bold tracking-[0.12em]">Günlük Makale</span>
            <span className="truncate text-right font-semibold">{headerLabel}</span>
          </>
        ) : (
          <>
            <span className="truncate font-semibold">{headerLabel}</span>
            <span className="shrink-0 font-editorial italic text-[10.5px] font-semibold tracking-normal normal-case text-[#4F3B27]">
              Türkçe Ansiklopedi
            </span>
          </>
        )}
        <span
          aria-hidden="true"
          className="absolute -bottom-[3.5px] left-1/2 -translate-x-1/2 w-[6px] h-[6px] rotate-45"
          style={{ backgroundColor: accentColor }}
        />
      </header>

      <div className="flex-1 min-h-0 min-w-0 flex flex-col overflow-y-auto no-scrollbar pr-0.5">
        {content}
      </div>

      {/* Bottom Running Footer */}
      <footer
        className={`pt-1.5 mt-2 border-t flex items-center justify-between gap-4 text-[8.4px] leading-none shrink-0 font-sans ${
          isDarkTheme
            ? 'border-white/15 text-[#E8DFD2]/75'
            : 'border-[#543E28]/30 text-[#3B2E22]'
        }`}
      >
        {side === 'left' ? (
          <>
            <span
              className="font-display font-bold text-[10.5px] tabular-nums shrink-0"
              style={{ color: accentColor }}
            >
              {pageNumber ?? ''}
            </span>
            <span className="tracking-[0.13em] font-semibold uppercase truncate">{footerLabel}</span>
          </>
        ) : (
          <>
            <span className="tracking-[0.13em] font-semibold uppercase truncate">{footerLabel}</span>
            <span
              className="font-display font-bold text-[10.5px] tabular-nums shrink-0"
              style={{ color: accentColor }}
            >
              {pageNumber ?? ''}
            </span>
          </>
        )}
      </footer>
    </div>
  );
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function OpenBookShell({
  currentView,
  leftPage,
  rightPage,
  mobileContent,
  mobilePageKey,
  leftPageNumber,
  rightPageNumber,
  leftFooterLabel = 'GÜNLÜK MAKALE',
  rightFooterLabel = 'Dilnoza Sabirova',
  leftHeaderLabel = 'Ansiklopedik Dizi',
  rightHeaderLabel = 'Resimli Makale Kitabı',
  leftBg,
  rightBg,
  leftSurfaceClass,
  rightSurfaceClass,
  leftDark = false,
  rightDark = false,
  leftBleed = false,
  rightBleed = false,
  mobileBg,
  mobileSurfaceClass = '',
  mobileDark = false,
  mobileBleed = false,
  accentColor,
  turnAnim = null,
  spreadKey,
  spreadEnter = null,
  theme,
  showFontControls = false,
  progressPercent,
  onNavigate,
  onToggleTheme,
  onDecreaseFont,
  onIncreaseFont,
  onPrevPage,
  onNextPage,
  prevLabel = 'Önceki',
  nextLabel = 'Sonraki',
  canPrev = false,
  canNext = false,
  extraDeskActions,
}: OpenBookShellProps) {
  const incoming: OpenBookSpreadSnapshot = {
    key: spreadKey,
    leftPage,
    rightPage,
    leftPageNumber,
    rightPageNumber,
    leftFooterLabel,
    rightFooterLabel,
    leftHeaderLabel,
    rightHeaderLabel,
    leftBg,
    rightBg,
    leftSurfaceClass,
    rightSurfaceClass,
    leftDark,
    rightDark,
    leftBleed,
    rightBleed,
    accentColor,
  };

  // Refs store the last committed spread safely without triggering extra renders
  const lastSnapshotRef = useRef<OpenBookSpreadSnapshot>(incoming);
  const lastKeyRef = useRef<string>(spreadKey);
  const lastDirRef = useRef<'next' | 'prev'>('next');
  const flipTimerRef = useRef<number | null>(null);
  const flipIdRef = useRef(0);

  const [flip, setFlip] = useState<ActiveFlip | null>(null);

  // Mobile single-page realistic flip refs/state
  const [mobileSide, setMobileSide] = useState<'left' | 'right'>('left');
  const currentMobileKey = mobilePageKey ?? `${spreadKey}-${mobileSide}`;
  const defaultMobileNode = (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex items-center gap-1 pb-2 mb-2.5 border-b border-[var(--border-hairline)] shrink-0">
        <button
          type="button"
          onClick={() => {
            lastDirRef.current = 'prev';
            setMobileSide('left');
          }}
          className={`flex-1 py-1 text-[10.5px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
            mobileSide === 'left'
              ? 'bg-[var(--text-primary)] text-[var(--bg-page)] font-medium'
              : 'text-[var(--text-muted)] border border-[var(--border-hairline)]'
          }`}
        >
          {leftFooterLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            lastDirRef.current = 'next';
            setMobileSide('right');
          }}
          className={`flex-1 py-1 text-[10.5px] uppercase tracking-[0.12em] cursor-pointer transition-colors ${
            mobileSide === 'right'
              ? 'bg-[var(--text-primary)] text-[var(--bg-page)] font-medium'
              : 'text-[var(--text-muted)] border border-[var(--border-hairline)]'
          }`}
        >
          {rightFooterLabel}
        </button>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">
        {mobileSide === 'left' ? leftPage : rightPage}
      </div>
    </div>
  );
  const mobileNode = mobileContent ?? defaultMobileNode;
  const lastMobileNodeRef = useRef<ReactNode>(mobileNode);
  const lastMobileKeyRef = useRef<string>(currentMobileKey);
  const mobileTimerRef = useRef<number | null>(null);
  const mobileIdRef = useRef(0);
  const [mobileFlip, setMobileFlip] = useState<{
    dir: 'next' | 'prev';
    from: ReactNode;
    id: number;
  } | null>(null);

  // Track requested direction without causing re-renders
  if (turnAnim) lastDirRef.current = turnAnim;
  else if (spreadEnter) lastDirRef.current = spreadEnter;

  // Trigger desktop 3D double-sided page turn ONLY when spreadKey changes
  useEffect(() => {
    if (spreadKey === lastKeyRef.current) {
      lastSnapshotRef.current = incoming;
      return;
    }

    const fromSnapshot = lastSnapshotRef.current;
    lastKeyRef.current = spreadKey;
    lastSnapshotRef.current = incoming;

    if (prefersReducedMotion()) {
      setFlip(null);
      return;
    }

    const dir = lastDirRef.current;
    const nextFlipId = ++flipIdRef.current;
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);

    setFlip({ dir, from: fromSnapshot, id: nextFlipId });

    flipTimerRef.current = window.setTimeout(() => {
      setFlip((active) => (active && active.id === nextFlipId ? null : active));
      flipTimerRef.current = null;
    }, FLIP_DURATION_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spreadKey]);

  // Keep snapshot ref fresh when content updates under the same spreadKey
  useEffect(() => {
    setMobileSide('left');
  }, [currentView]);

  useEffect(() => {
    if (spreadKey === lastKeyRef.current) {
      lastSnapshotRef.current = incoming;
    }
  });

  // Trigger mobile single-page flip ONLY when mobilePageKey changes
  useEffect(() => {
    if (currentMobileKey === lastMobileKeyRef.current) {
      lastMobileNodeRef.current = mobileNode;
      return;
    }

    const fromNode = lastMobileNodeRef.current;
    lastMobileKeyRef.current = currentMobileKey;
    lastMobileNodeRef.current = mobileNode;

    if (prefersReducedMotion()) {
      setMobileFlip(null);
      return;
    }

    const dir = lastDirRef.current;
    const nextId = ++mobileIdRef.current;
    if (mobileTimerRef.current) window.clearTimeout(mobileTimerRef.current);

    setMobileFlip({ dir, from: fromNode, id: nextId });

    mobileTimerRef.current = window.setTimeout(() => {
      setMobileFlip((active) => (active && active.id === nextId ? null : active));
      mobileTimerRef.current = null;
    }, MOBILE_FLIP_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMobileKey]);

  useEffect(() => {
    if (currentMobileKey === lastMobileKeyRef.current) {
      lastMobileNodeRef.current = mobileNode;
    }
  });

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      if (mobileTimerRef.current) window.clearTimeout(mobileTimerRef.current);
    };
  }, []);

  const triggerPrev = () => {
    if (!canPrev || !onPrevPage) return;
    lastDirRef.current = 'prev';
    onPrevPage();
  };

  const triggerNext = () => {
    if (!canNext || !onNextPage) return;
    lastDirRef.current = 'next';
    onNextPage();
  };

  // While flipping:
  //   NEXT: Base left keeps `from.left`; Base right reveals live `incoming.right`.
  //         Flipping sheet (hinged on left edge of right half): Front = `from.right`, Back = `incoming.left`.
  //   PREV: Base left reveals live `incoming.left`; Base right keeps `from.right`.
  //         Flipping sheet (hinged on right edge of left half): Front = `from.left`, Back = `incoming.right`.
  const baseLeft = flip ? (flip.dir === 'next' ? flip.from : incoming) : incoming;
  const baseRight = flip ? (flip.dir === 'next' ? incoming : flip.from) : incoming;

  return (
    <div className="no-print desk-backdrop h-[100dvh] w-full flex flex-col justify-between px-2.5 sm:px-5 lg:px-8 py-2 sm:py-3 overflow-hidden">
      {/* Subtle Top Desk Controls (quiet desk margin tools) */}
      <div className="w-full max-w-[1380px] mx-auto mb-1.5 flex items-center justify-between gap-2 text-xs shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('cover')}
            className="inline-flex items-center gap-1.5 px-2 py-1 text-[10.5px] tracking-[0.16em] uppercase font-display text-[var(--text-primary)] hover:text-[var(--accent-gold-dark)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Kitap kapağına dön"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent-gold-dark)]" />
            <span>Kapağı Kapat</span>
          </button>
          <span className="hidden sm:inline text-[var(--border-hairline)]" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline text-[11px] text-[var(--text-muted)] tabular-nums">
            Kitabın %{progressPercent}’i tamamlandı
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {extraDeskActions}

          {showFontControls && onDecreaseFont && onIncreaseFont && (
            <div className="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-page)]/85">
              <button
                type="button"
                onClick={onDecreaseFont}
                aria-label="Yazıyı küçült"
                className="px-2 py-1 text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-1.5 text-[10.5px] font-medium text-[var(--text-muted)] border-x border-[var(--border-hairline)]">
                A
              </span>
              <button
                type="button"
                onClick={onIncreaseFont}
                aria-label="Yazıyı büyüt"
                className="px-2 py-1 text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aydınlık okuma lambası' : 'Gece okuma modu'}
            className="w-7 h-7 inline-flex items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-page)]/85 text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* THE PHYSICAL OPEN HARDCOVER BOOK (true A4 portrait pages ~0.707 each) */}
      <div className="w-full max-w-[1380px] mx-auto flex-1 min-h-0 flex flex-col items-center justify-center">
        {/* Quiet Editorial Navigation Links above the open book */}
        <nav
          className="w-full lg:w-[min(100%,1128px)] flex items-center justify-center sm:justify-start gap-4 sm:gap-6 px-2 sm:px-3 mb-2 overflow-x-auto no-scrollbar shrink-0"
          role="tablist"
          aria-label="Kitap bölümleri"
        >
          {BOOKMARK_TABS.map((t) => {
            const active = currentView === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  lastDirRef.current = t.id === 'toc' ? 'prev' : 'next';
                  onNavigate(t.id);
                }}
                className={`inline-flex items-center gap-1.5 pb-1 text-[11px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
                  active
                    ? 'border-[#1F1B18] dark:border-[#F2ECE2] text-[var(--text-primary)] font-semibold'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-3 h-3 shrink-0 opacity-75" />
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Clean Two-Page Open Book Spread — Exact A4 Open Spread (420×297 mm -> 1.414:1) */}
        <div className="physical-book-board box-border relative w-full flex-1 lg:flex-none lg:h-[min(calc(100dvh-124px),820px)] lg:w-auto lg:max-w-full lg:aspect-[1.414/1] min-h-0 flex flex-col">
          {/* Desktop Two-Page Open Spread with Realistic 3D Page-Flip */}
          <div className="hidden lg:flex items-stretch w-full h-full min-h-0">
            <div className="book-stack-left w-3 shrink-0 rounded-l-[2px] border-y border-l border-[var(--border-hairline)]" />

            <div className="open-book-shell relative flex-1 min-w-0 min-h-0 overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-page)]">
              {/* Stationary Base Two-Page Spread — Two Independent Physical Pages */}
              <div className="w-full h-full grid grid-cols-2">
                <section className="h-full min-w-0 min-h-0 overflow-hidden">
                  <PageSurface
                    side="left"
                    content={baseLeft.leftPage}
                    pageNumber={baseLeft.leftPageNumber}
                    headerLabel={baseLeft.leftHeaderLabel ?? 'Ansiklopedik Dizi'}
                    footerLabel={baseLeft.leftFooterLabel ?? 'GÜNLÜK MAKALE'}
                    bg={baseLeft.leftBg}
                    surfaceClass={baseLeft.leftSurfaceClass}
                    isDark={baseLeft.leftDark}
                    isBleed={baseLeft.leftBleed}
                    accentColor={baseLeft.accentColor}
                  />
                </section>
                <section className="h-full min-h-0 overflow-hidden">
                  <PageSurface
                    side="right"
                    content={baseRight.rightPage}
                    pageNumber={baseRight.rightPageNumber}
                    headerLabel={baseRight.rightHeaderLabel ?? 'Resimli Makale Kitabı'}
                    footerLabel={baseRight.rightFooterLabel ?? 'Dilnoza Sabirova'}
                    bg={baseRight.rightBg}
                    surfaceClass={baseRight.rightSurfaceClass}
                    isDark={baseRight.rightDark}
                    isBleed={baseRight.rightBleed}
                    accentColor={baseRight.accentColor}
                  />
                </section>
              </div>

              {/* Center Binding Shadow */}
              <div className="open-book-binding absolute inset-y-0 left-1/2 -translate-x-1/2 w-24 z-20" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--border-hairline)] z-20 pointer-events-none" />

              {/* Sweeping Cast Shadows during page turn */}
              {flip && flip.dir === 'next' && (
                <div key={`shadow-r-${flip.id}`} className="flip-cast-shadow-right" />
              )}
              {flip && flip.dir === 'prev' && (
                <div key={`shadow-l-${flip.id}`} className="flip-cast-shadow-left" />
              )}

              {/* ACTUAL 3D DOUBLE-SIDED TURNING SHEET */}
              {flip && flip.dir === 'next' && (
                <div key={`flip-${flip.id}`} className="flip-sheet-3d flip-sheet-next">
                  {/* Front of right page leaving */}
                  <div className="flip-face">
                    <PageSurface
                      side="right"
                      content={flip.from.rightPage}
                      pageNumber={flip.from.rightPageNumber}
                      headerLabel={flip.from.rightHeaderLabel ?? 'Resimli Makale Kitabı'}
                      footerLabel={flip.from.rightFooterLabel ?? 'Dilnoza Sabirova'}
                      bg={flip.from.rightBg}
                      surfaceClass={flip.from.rightSurfaceClass}
                      isDark={flip.from.rightDark}
                      isBleed={flip.from.rightBleed}
                      accentColor={flip.from.accentColor}
                    />
                    <div className="absolute inset-0 flip-sheen-next-front pointer-events-none" />
                  </div>
                  {/* Back of sheet landing as new left page */}
                  <div className="flip-face flip-face-back">
                    <PageSurface
                      side="left"
                      content={incoming.leftPage}
                      pageNumber={incoming.leftPageNumber}
                      headerLabel={incoming.leftHeaderLabel ?? 'Ansiklopedik Dizi'}
                      footerLabel={incoming.leftFooterLabel ?? 'GÜNLÜK MAKALE'}
                      bg={incoming.leftBg}
                      surfaceClass={incoming.leftSurfaceClass}
                      isDark={incoming.leftDark}
                      isBleed={incoming.leftBleed}
                      accentColor={incoming.accentColor}
                    />
                    <div className="absolute inset-0 flip-sheen-next-back pointer-events-none" />
                  </div>
                </div>
              )}

              {flip && flip.dir === 'prev' && (
                <div key={`flip-${flip.id}`} className="flip-sheet-3d flip-sheet-prev">
                  {/* Front of left page leaving */}
                  <div className="flip-face">
                    <PageSurface
                      side="left"
                      content={flip.from.leftPage}
                      pageNumber={flip.from.leftPageNumber}
                      headerLabel={flip.from.leftHeaderLabel ?? 'Ansiklopedik Dizi'}
                      footerLabel={flip.from.leftFooterLabel ?? 'GÜNLÜK MAKALE'}
                      bg={flip.from.leftBg}
                      surfaceClass={flip.from.leftSurfaceClass}
                      isDark={flip.from.leftDark}
                      isBleed={flip.from.leftBleed}
                      accentColor={flip.from.accentColor}
                    />
                    <div className="absolute inset-0 flip-sheen-prev-front pointer-events-none" />
                  </div>
                  {/* Back of sheet landing as new right page */}
                  <div className="flip-face flip-face-back">
                    <PageSurface
                      side="right"
                      content={incoming.rightPage}
                      pageNumber={incoming.rightPageNumber}
                      headerLabel={incoming.rightHeaderLabel ?? 'Resimli Makale Kitabı'}
                      footerLabel={incoming.rightFooterLabel ?? 'Dilnoza Sabirova'}
                      bg={incoming.rightBg}
                      surfaceClass={incoming.rightSurfaceClass}
                      isDark={incoming.rightDark}
                      isBleed={incoming.rightBleed}
                      accentColor={incoming.accentColor}
                    />
                    <div className="absolute inset-0 flip-sheen-prev-back pointer-events-none" />
                  </div>
                </div>
              )}

              {/* Subtle Interactive Corner Curl Hotspots (click bottom-outer corner to turn page) */}
              {onPrevPage && canPrev && (
                <button
                  type="button"
                  onClick={triggerPrev}
                  aria-label={prevLabel}
                  title={prevLabel}
                  className="group absolute bottom-0 left-0 z-30 w-16 h-16 cursor-pointer flex items-end justify-start p-0"
                >
                  <span className="corner-curl-left block w-5 h-5 group-hover:w-10 group-hover:h-10 opacity-70 group-hover:opacity-100 rounded-tr-[4px]" />
                </button>
              )}

              {onNextPage && canNext && (
                <button
                  type="button"
                  onClick={triggerNext}
                  aria-label={nextLabel}
                  title={nextLabel}
                  className="group absolute bottom-0 right-0 z-30 w-16 h-16 cursor-pointer flex items-end justify-end p-0"
                >
                  <span className="corner-curl-right block w-5 h-5 group-hover:w-10 group-hover:h-10 opacity-70 group-hover:opacity-100 rounded-tl-[4px]" />
                </button>
              )}
            </div>

            <div className="book-stack-right w-3 shrink-0 rounded-r-[2px] border-y border-r border-[var(--border-hairline)]" />
          </div>

          {/* Mobile & Tablet Single Physical Page (Zero Vertical Scroll + Realistic Flip) */}
          <div
            style={mobileBg ? { backgroundColor: mobileBg } : undefined}
            className={`lg:hidden mobile-book-stage relative flex-1 min-h-0 border border-[var(--border-hairline)] overflow-hidden flex flex-col ${
              mobileBg ? '' : 'paper-texture'
            } ${mobileSurfaceClass}`}
          >
            <div
              className={`relative flex-1 min-h-0 overflow-hidden ${
                mobileBleed ? 'p-0' : 'px-4 sm:px-6 pt-3.5 pb-2'
              }`}
            >
              <div className="h-full overflow-y-auto no-scrollbar flex flex-col">{mobileNode}</div>

              {mobileFlip && (
                <div
                  key={`mflip-${mobileFlip.id}`}
                  className={`paper-texture px-4 sm:px-6 pt-4 pb-2.5 overflow-hidden border-r border-[var(--border-hairline)] ${
                    mobileFlip.dir === 'next' ? 'mobile-flip-sheet-next' : 'mobile-flip-sheet-prev'
                  }`}
                >
                  <div className="h-full overflow-hidden flex flex-col">{mobileFlip.from}</div>
                </div>
              )}
            </div>

            <footer
              className={`px-4 sm:px-6 py-2 border-t flex items-center justify-between gap-2 text-[10px] shrink-0 ${
                mobileDark
                  ? 'border-white/15 text-[#E8DFD2]/75'
                  : 'border-[var(--border-hairline)] text-[var(--text-muted)]'
              }`}
            >
              <span className="tracking-[0.12em] uppercase truncate">
                {!mobileContent && mobileSide === 'right' ? rightFooterLabel : leftFooterLabel}
              </span>
              <span className="font-editorial italic text-[13px] tabular-nums shrink-0">
                {!mobileContent && mobileSide === 'right'
                  ? rightPageNumber
                    ? `s. ${rightPageNumber}`
                    : ''
                  : leftPageNumber
                  ? `s. ${leftPageNumber}`
                  : ''}
              </span>
            </footer>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Desk Margin Bar (with clean Prev / Next book-turn controls) */}
      <div className="w-full max-w-[1380px] mx-auto mt-1.5 flex items-center justify-between gap-3 text-[11px] text-[var(--text-muted)] shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          {onPrevPage ? (
            <button
              type="button"
              disabled={!canPrev}
              onClick={triggerPrev}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] tracking-[0.12em] uppercase font-display text-[var(--text-primary)] border border-[var(--border-hairline)] bg-[var(--bg-page)]/80 hover:border-[var(--accent-gold)] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{prevLabel}</span>
            </button>
          ) : (
            <span className="font-editorial italic text-[13px] truncate">
              “Her gün yeni bir bilgi, her gün yeni bir keşif.”
            </span>
          )}
        </div>

        <span className="hidden md:inline font-editorial italic text-[13px] truncate">
          “Her gün yeni bir bilgi, her gün yeni bir keşif.”
        </span>

        <div className="flex items-center gap-2 min-w-0">
          {onNextPage ? (
            <button
              type="button"
              disabled={!canNext}
              onClick={triggerNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 text-[11px] tracking-[0.12em] uppercase font-display bg-[var(--text-primary)] text-[var(--bg-page)] hover:opacity-90 disabled:opacity-30 disabled:pointer-events-none transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{nextLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="hidden sm:inline text-[11px]">← → ok tuşları</span>
          )}
        </div>
      </div>
    </div>
  );
}
