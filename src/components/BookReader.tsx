import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, BookmarkCheck, CheckCircle2, Circle, Printer } from 'lucide-react';
import { ARTICLES, getArticleIndex } from '../data/articles';
import { getArticleArtDirection } from '../data/articleArtDirection';
import { getArticleEnrichment } from '../data/articleEnrichment';
import { getArticleVisualSpec } from '../data/articleVisuals';
import { CHAPTER_MAP } from '../data/categories';
import type { RouteView, UserPreferences } from '../types/book';
import { OpenBookShell } from './OpenBookShell';
import {
  renderArchetypePage1,
  renderArchetypePage2,
  renderArchetypePage3,
  renderArchetypePage4,
} from './editorial/ReferenceArchetypes';
import { SKY_BLUE_ENCYCLOPEDIA } from '../data/encyclopedia/skyBlue';
import {
  renderFlagshipPage1,
  renderFlagshipPage2,
  renderFlagshipPage3,
  renderFlagshipPage4,
} from './editorial/EncyclopediaFlagshipPages';
import { A4PrintBook } from './editorial/A4PrintBook';

interface BookReaderProps {
  articleId: string;
  bookmarks: string[];
  completedArticles: string[];
  preferences: UserPreferences;
  progressPercent: number;
  onSelectArticle: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onToggleCompleted: (id: string) => void;
  onSetFontSize: (size: UserPreferences['fontSize']) => void;
  onToggleTheme: () => void;
  onNavigate: (view: RouteView) => void;
}

const FONT_SIZE_MAP: Record<UserPreferences['fontSize'], string> = {
  sm: 'book-prose text-[10.1px] leading-[1.52]',
  md: 'book-prose text-[10.7px] leading-[1.55]',
  lg: 'book-prose text-[11.3px] leading-[1.58]',
  xl: 'book-prose text-[11.9px] leading-[1.6]',
};

const FONT_ORDER: UserPreferences['fontSize'][] = ['sm', 'md', 'lg', 'xl'];
const TOTAL_SPREADS = 2; // Spread 0: Page 1 + Page 2 | Spread 1: Page 3 + Page 4
const TOTAL_MOBILE_PAGES = 4;

export function BookReader({
  articleId,
  bookmarks,
  completedArticles,
  preferences,
  progressPercent,
  onSelectArticle,
  onToggleBookmark,
  onToggleCompleted,
  onSetFontSize,
  onToggleTheme,
  onNavigate,
}: BookReaderProps) {
  const [spreadPart, setSpreadPart] = useState<0 | 1>(0);
  const [mobilePage, setMobilePage] = useState<number>(0);
  const [activePin, setActivePin] = useState<number>(1);
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prevArticleIdRef = useRef<string>(articleId);

  const currentIndex = Math.max(0, getArticleIndex(articleId));
  const article = ARTICLES[currentIndex] ?? ARTICLES[0];
  const chapter = CHAPTER_MAP[article.chapterId];
  const visual = useMemo(() => getArticleVisualSpec(article), [article]);
  const enrichment = useMemo(() => getArticleEnrichment(article), [article]);
  const art = useMemo(() => getArticleArtDirection(article), [article]);

  const nextArticle = currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : null;
  const nextVisual = useMemo(
    () => (nextArticle ? getArticleVisualSpec(nextArticle) : null),
    [nextArticle]
  );
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;

  const isBookmarked = bookmarks.includes(article.id);
  const isCompleted = completedArticles.includes(article.id);
  const bodySizeClass = FONT_SIZE_MAP[preferences.fontSize];

  useEffect(() => {
    if (prevArticleIdRef.current !== article.id) {
      prevArticleIdRef.current = article.id;
      setSpreadPart(0);
      setMobilePage(0);
      setActivePin(1);
    }
  }, [article.id]);

  const handleNextSpread = () => {
    if (spreadPart < TOTAL_SPREADS - 1) {
      setTurnDir('next');
      setSpreadPart(1);
      setMobilePage(2);
    } else if (nextArticle) {
      setTurnDir('next');
      onSelectArticle(nextArticle.id);
    }
  };

  const handlePrevSpread = () => {
    if (spreadPart > 0) {
      setTurnDir('prev');
      setSpreadPart(0);
      setMobilePage(0);
    } else if (prevArticle) {
      setTurnDir('prev');
      onSelectArticle(prevArticle.id);
    } else {
      setTurnDir('prev');
      onNavigate('toc');
    }
  };

  const handleNextMobile = () => {
    if (mobilePage < TOTAL_MOBILE_PAGES - 1) {
      setTurnDir('next');
      const next = mobilePage + 1;
      setMobilePage(next);
      setSpreadPart(Math.floor(next / 2) as 0 | 1);
    } else if (nextArticle) {
      setTurnDir('next');
      onSelectArticle(nextArticle.id);
    }
  };

  const handlePrevMobile = () => {
    if (mobilePage > 0) {
      setTurnDir('prev');
      const prev = mobilePage - 1;
      setMobilePage(prev);
      setSpreadPart(Math.floor(prev / 2) as 0 | 1);
    } else if (prevArticle) {
      setTurnDir('prev');
      onSelectArticle(prevArticle.id);
    } else {
      setTurnDir('prev');
      onNavigate('toc');
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (window.innerWidth < 1024) handleNextMobile();
        else handleNextSpread();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (window.innerWidth < 1024) handlePrevMobile();
        else handlePrevSpread();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) handleNextMobile();
      else handlePrevMobile();
    }
  };

  const currentFontIdx = FONT_ORDER.indexOf(preferences.fontSize);
  const decreaseFont = () => {
    if (currentFontIdx > 0) onSetFontSize(FONT_ORDER[currentFontIdx - 1]);
  };
  const increaseFont = () => {
    if (currentFontIdx < FONT_ORDER.length - 1) onSetFontSize(FONT_ORDER[currentFontIdx + 1]);
  };

  const basePage = currentIndex * 4 + 1;
  const leftPageNum = basePage + spreadPart * 2;
  const rightPageNum = leftPageNum + 1;

  const pageCtx = {
    article,
    chapter,
    visual,
    enrichment,
    art,
    bodySizeClass,
    isDarkBookMode: preferences.theme === 'dark',
  };

  const isSkyBlueFlagship = article.id === 'gokyuzu-neden-mavidir';
  const flagshipCtx = {
    article,
    chapter,
    data: SKY_BLUE_ENCYCLOPEDIA,
    palette: art.palette,
    bodySizeClass,
  };

  const isGalleryBleedArticle = !isSkyBlueFlagship && art.archetype === 'gallery-bleed';

  const page1 = (
    <div
      key={`p1-${article.id}`}
      className={isGalleryBleedArticle ? 'h-full' : 'min-h-full flex flex-col'}
    >
      {isSkyBlueFlagship ? renderFlagshipPage1(flagshipCtx) : renderArchetypePage1(pageCtx)}
    </div>
  );
  const page2 = (
    <div key={`p2-${article.id}`} className="min-h-full flex flex-col">
      {isSkyBlueFlagship ? renderFlagshipPage2(flagshipCtx) : renderArchetypePage2(pageCtx)}
    </div>
  );
  const page3 = (
    <div key={`p3-${article.id}`} className="min-h-full flex flex-col">
      {isSkyBlueFlagship
        ? renderFlagshipPage3(flagshipCtx)
        : renderArchetypePage3({
            ...pageCtx,
            activePin,
            onSelectPin: setActivePin,
          })}
    </div>
  );
  const page4 = (
    <div key={`p4-${article.id}`} className="min-h-full flex flex-col">
      {isSkyBlueFlagship
        ? renderFlagshipPage4({
            ...flagshipCtx,
            nextArticle,
            nextVisual,
            onNextArticle: (id) => {
              setTurnDir('next');
              onSelectArticle(id);
            },
          })
        : renderArchetypePage4({
            ...pageCtx,
            nextArticle,
            nextVisual,
            onNextArticle: (id) => {
              setTurnDir('next');
              onSelectArticle(id);
            },
          })}
    </div>
  );

  const isGalleryBleedOpening =
    !isSkyBlueFlagship && art.archetype === 'gallery-bleed' && spreadPart === 0;
  const isGalleryBleedMobile =
    !isSkyBlueFlagship && art.archetype === 'gallery-bleed' && mobilePage === 0;

  const leftIdx = spreadPart === 0 ? 0 : 2;
  const rightIdx = spreadPart === 0 ? 1 : 3;

  const activeLeftPage = spreadPart === 0 ? page1 : page3;
  const activeRightPage = spreadPart === 0 ? page2 : page4;
  const rightFooter =
    spreadPart === 0 ? article.title : 'Ek Keşifler & Sonuç';

  const mobilePages = [page1, page2, page3, page4];
  const mobileContent = (
    <div
      className="h-full flex flex-col justify-between overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">{mobilePages[mobilePage]}</div>
      <div className="pt-2 flex items-center justify-center gap-1.5 shrink-0">
        {mobilePages.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setTurnDir(idx > mobilePage ? 'next' : 'prev');
              setMobilePage(idx);
              setSpreadPart(Math.floor(idx / 2) as 0 | 1);
            }}
            aria-label={`Sayfa ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === mobilePage ? 'w-5' : 'w-1.5 bg-[#382B25]/22'
            }`}
            style={idx === mobilePage ? { backgroundColor: art.palette.primary } : undefined}
          />
        ))}
      </div>
    </div>
  );

  const deskActions = (
    <>
      <button
        type="button"
        onClick={() => window.print()}
        title="Bu makaleyi A4 PDF olarak yazdır veya kaydet"
        className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-page)]/85 text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Printer className="w-3 h-3" />
        <span className="hidden sm:inline">A4 PDF</span>
      </button>

      <button
        type="button"
        onClick={() => onToggleBookmark(article.id)}
        className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          isBookmarked
            ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)]/15 text-[var(--text-primary)] font-medium'
            : 'border-[var(--border-hairline)] bg-[var(--bg-page)]/85 text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
        }`}
      >
        {isBookmarked ? <BookmarkCheck className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
        <span className="hidden sm:inline">{isBookmarked ? 'Kayıtlı' : 'Kaydet'}</span>
      </button>

      <button
        type="button"
        onClick={() => onToggleCompleted(article.id)}
        className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          isCompleted
            ? 'border-[#4E6B5C] bg-[#4E6B5C]/15 text-[var(--text-primary)] font-medium'
            : 'border-[var(--border-hairline)] bg-[var(--bg-page)]/85 text-[var(--text-secondary)] hover:border-[#4E6B5C]'
        }`}
      >
        {isCompleted ? (
          <CheckCircle2 className="w-3 h-3 text-[#4E6B5C]" />
        ) : (
          <Circle className="w-3 h-3" />
        )}
        <span className="hidden sm:inline">{isCompleted ? 'Okundu' : 'Okudum'}</span>
      </button>
    </>
  );

  const nextLabel =
    spreadPart === 0 ? 'Sonraki Sayfa' : nextArticle ? 'Sonraki Makale' : 'Son';

  const prevLabel =
    spreadPart === 0 ? (prevArticle ? 'Önceki Makale' : 'İçindekiler') : 'Önceki Sayfa';

  return (
    <>
      <OpenBookShell
        currentView="reader"
        leftPage={activeLeftPage}
        rightPage={activeRightPage}
        mobileContent={mobileContent}
        mobilePageKey={`${article.id}-m-${mobilePage}`}
        leftPageNumber={leftPageNum}
        rightPageNumber={rightPageNum}
        leftHeaderLabel={chapter.title}
        rightHeaderLabel={article.title}
        leftFooterLabel={chapter.shortTitle}
        rightFooterLabel={rightFooter}
        leftBg={art.palette.pageBg[leftIdx]}
        rightBg={art.palette.pageBg[rightIdx]}
        leftSurfaceClass=""
        rightSurfaceClass=""
        leftDark={false}
        rightDark={false}
        leftBleed={isGalleryBleedOpening}
        rightBleed={false}
        mobileBg={art.palette.pageBg[mobilePage]}
        mobileSurfaceClass=""
        mobileDark={false}
        mobileBleed={isGalleryBleedMobile}
        accentColor={art.palette.primary}
        turnAnim={turnDir}
        spreadKey={`${article.id}-${spreadPart}`}
        spreadEnter={turnDir}
        theme={preferences.theme}
        fontSize={preferences.fontSize}
        showFontControls
        progressPercent={progressPercent}
        onNavigate={onNavigate}
        onToggleTheme={onToggleTheme}
        onDecreaseFont={decreaseFont}
        onIncreaseFont={increaseFont}
        onPrevPage={handlePrevSpread}
        prevLabel={prevLabel}
        canPrev
        onNextPage={handleNextSpread}
        nextLabel={nextLabel}
        canNext={spreadPart < TOTAL_SPREADS - 1 || Boolean(nextArticle)}
        extraDeskActions={deskActions}
      />

      <A4PrintBook
        article={article}
        chapter={chapter}
        visual={visual}
        enrichment={enrichment}
        art={art}
        basePageNumber={basePage}
      />
    </>
  );
}
