import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bookmark, Check } from 'lucide-react';
import {
  ARTICLES,
  getArticleIndex,
  getArticlesByChapter,
  getDailyFeaturedArticle,
} from '../data/articles';
import { CHAPTERS } from '../data/categories';
import type { Article, ChapterId, RouteView } from '../types/book';
import { OpenBookShell } from './OpenBookShell';

interface BookTOCSpreadProps {
  completedArticles: string[];
  bookmarks: string[];
  progressPercent: number;
  theme: 'light' | 'dark';
  onNavigate: (view: RouteView) => void;
  onToggleTheme: () => void;
  onOpenArticle: (articleId: string) => void;
}

function realPageOf(articleId: string): number {
  const idx = Math.max(0, getArticleIndex(articleId));
  return idx * 4 + 1;
}

const LEFT_CHAPTERS: ChapterId[] = ['doga-ve-evren', 'hayvanlar-dunyasi', 'bilim-ve-teknoloji'];
const RIGHT_CHAPTERS: ChapterId[] = [
  'insan-ve-psikoloji',
  'tarih-ve-kultur',
  'gunluk-yasam',
  'ilginc-bilgiler',
];

const MOBILE_PAGES: ChapterId[][] = [
  ['doga-ve-evren', 'hayvanlar-dunyasi'],
  ['bilim-ve-teknoloji', 'insan-ve-psikoloji'],
  ['tarih-ve-kultur', 'gunluk-yasam', 'ilginc-bilgiler'],
];

export function BookTOCSpread({
  completedArticles,
  bookmarks,
  progressPercent,
  theme,
  onNavigate,
  onToggleTheme,
  onOpenArticle,
}: BookTOCSpreadProps) {
  const [viewMode, setViewMode] = useState<'all' | 'chapters'>('all');
  const [selectedChapterId, setSelectedChapterId] = useState<ChapterId>('doga-ve-evren');
  const [mobileIdx, setMobileIdx] = useState<number>(0);
  const [turnDir, setTurnDir] = useState<'next' | 'prev'>('next');
  const touchStartX = useRef<number | null>(null);

  const featuredArticle = useMemo(() => getDailyFeaturedArticle(), []);

  const selectedChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === selectedChapterId) ?? CHAPTERS[0],
    [selectedChapterId]
  );

  const chapterArticles = useMemo(
    () => getArticlesByChapter(selectedChapter.id),
    [selectedChapter.id]
  );

  const handleNext = () => {
    setTurnDir('next');
    onOpenArticle(ARTICLES[0].id);
  };

  const handlePrev = () => {
    setTurnDir('prev');
    onNavigate('cover');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (window.innerWidth < 1024 && mobileIdx < MOBILE_PAGES.length - 1) {
          setTurnDir('next');
          setMobileIdx((p) => p + 1);
        } else {
          handleNext();
        }
      } else if (e.key === 'ArrowLeft') {
        if (window.innerWidth < 1024 && mobileIdx > 0) {
          setTurnDir('prev');
          setMobileIdx((p) => p - 1);
        } else {
          handlePrev();
        }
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
      if (delta < 0 && mobileIdx < MOBILE_PAGES.length - 1) {
        setTurnDir('next');
        setMobileIdx((p) => p + 1);
      } else if (delta > 0 && mobileIdx > 0) {
        setTurnDir('prev');
        setMobileIdx((p) => p - 1);
      }
    }
  };

  const renderDenseRow = (article: Article, showBorder = false) => {
    const isDone = completedArticles.includes(article.id);
    const isSaved = bookmarks.includes(article.id);
    return (
      <li key={article.id}>
        <button
          type="button"
          onClick={() => {
            setTurnDir('next');
            onOpenArticle(article.id);
          }}
          className={`w-full py-[1px] flex items-baseline gap-1.5 text-left group cursor-pointer ${
            showBorder ? 'border-b border-[var(--border-hairline)]/40 last:border-b-0' : ''
          }`}
        >
          <span className="text-[9px] xl:text-[10px] text-[var(--accent-gold-dark)] w-3.5 shrink-0 tabular-nums font-medium leading-[1.22]">
            {String(article.number).padStart(2, '0')}
          </span>
          <span className="text-[10px] xl:text-[11px] text-[var(--text-primary)] group-hover:text-[var(--accent-gold-dark)] transition-colors truncate leading-[1.22]">
            {article.title}
          </span>
          <span className="flex-1 border-b border-dotted border-[var(--border-hairline)] mx-0.5 min-w-1.5" />
          {isDone && (
            <Check
              className="w-2.5 h-2.5 text-[#4E6B5C] shrink-0 self-center"
              aria-label="Okundu"
            />
          )}
          {isSaved && (
            <Bookmark
              className="w-2.5 h-2.5 text-[var(--accent-gold-dark)] shrink-0 self-center"
              fill="currentColor"
              aria-label="Kaydedildi"
            />
          )}
          <span className="text-[9.5px] xl:text-[10.5px] font-editorial italic text-[var(--text-muted)] shrink-0 tabular-nums leading-[1.22] w-6 text-right">
            {realPageOf(article.id)}
          </span>
        </button>
      </li>
    );
  };

  const renderChapterBlock = (chId: ChapterId, dense = true) => {
    const ch = CHAPTERS.find((c) => c.id === chId)!;
    const list = getArticlesByChapter(ch.id);
    const done = list.filter((a) => completedArticles.includes(a.id)).length;
    return (
      <div key={ch.id} className={dense ? 'flex flex-col justify-center' : 'mb-3 last:mb-0'}>
        <div className="flex items-baseline justify-between border-b border-[#2D241C]/22 pb-[1px] mb-[2px]">
          <h2 className="font-display text-[11px] xl:text-[12.5px] font-semibold tracking-[0.02em] text-[#1F1B18] leading-tight">
            <span className="text-[#6F645A] mr-1 tabular-nums">{ch.number}.</span>
            {ch.title}
          </h2>
          <span className="text-[9px] font-editorial italic text-[var(--text-muted)] tabular-nums shrink-0">
            {done}/{list.length}
          </span>
        </div>
        <ol className="flex flex-col">{list.map((a) => renderDenseRow(a, !dense))}</ol>
      </div>
    );
  };

  /* ---------- DEFAULT SPREAD: ALL 50 ARTICLES AT ONCE (24 left + 26 right) ---------- */
  const allLeftPage = (
    <div className="h-full flex flex-col justify-between gap-1 overflow-hidden">
      <div className="flex items-baseline justify-between pb-1 border-b border-[#2D241C]/35 shrink-0">
        <div>
          <h1 className="font-display text-[18px] xl:text-[21px] font-bold tracking-[0.06em] text-[#1F1B18] leading-none">
            İÇİNDEKİLER
          </h1>
          <p className="font-editorial italic text-[11.5px] text-[var(--text-muted)] mt-0.5 leading-none">
            7 Bölüm · {ARTICLES.length} Makale (01–24)
          </p>
        </div>
        <div className="text-right tabular-nums">
          <span className="text-[9.5px] text-[var(--text-muted)]">
            %{progressPercent} · {completedArticles.length}/{ARTICLES.length}
          </span>
          <div className="w-16 h-[2px] bg-[var(--border-hairline)] mt-1 overflow-hidden">
            <div
              className="h-full bg-[var(--accent-gold)] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col justify-evenly gap-1">
        {LEFT_CHAPTERS.map((id) => renderChapterBlock(id, true))}
      </div>

      <button
        type="button"
        onClick={() => {
          setTurnDir('next');
          onOpenArticle(featuredArticle.id);
        }}
        className="w-full pt-1 border-t border-[var(--border-hairline)] text-left group flex items-center justify-between gap-2 cursor-pointer shrink-0"
      >
        <span className="text-[9.5px] font-medium tracking-[0.14em] uppercase text-[#5A2A2E] shrink-0">
          Önerilen:
        </span>
        <span className="font-display text-[11px] text-[var(--text-primary)] group-hover:text-[var(--accent-gold-dark)] truncate flex-1">
          {featuredArticle.title}
        </span>
        <ArrowRight className="w-3 h-3 text-[var(--accent-gold-dark)] shrink-0 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );

  const allRightPage = (
    <div className="h-full flex flex-col justify-between gap-1 overflow-hidden">
      <div className="flex items-baseline justify-between pb-1 border-b border-[var(--border-hairline)] shrink-0">
        <span className="text-[9.5px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
          Devam · Makaleler 25–50
        </span>
        <button
          type="button"
          onClick={() => {
            setTurnDir('next');
            setViewMode('chapters');
          }}
          className="text-[10px] text-[var(--accent-gold-dark)] hover:underline cursor-pointer whitespace-nowrap shrink-0"
        >
          Bölüm Görselleri
        </button>
      </div>

      <div className="flex-1 min-h-0 flex flex-col justify-evenly gap-0.5">
        {RIGHT_CHAPTERS.map((id) => renderChapterBlock(id, true))}
      </div>

      <p className="pt-1 border-t border-[var(--border-hairline)] text-[9.5px] font-editorial italic text-[var(--text-muted)] text-right shrink-0">
        Herhangi bir makaleye tıklayarak doğrudan o sayfaya geçebilirsiniz.
      </p>
    </div>
  );

  /* ---------- OPTIONAL CHAPTER-CARD VIEW (for browsing illustrated plates) ---------- */
  const chaptersLeftPage = (
    <div className="h-full flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between pb-2.5 mb-3 border-b border-[var(--border-gold)]">
          <h1 className="font-display text-2xl tracking-[0.06em] text-[var(--text-primary)]">
            BÖLÜMLER
          </h1>
          <button
            type="button"
            onClick={() => {
              setTurnDir('prev');
              setViewMode('all');
            }}
            className="text-[11px] text-[var(--accent-gold-dark)] hover:underline cursor-pointer"
          >
            Tüm 50 Makale
          </button>
        </div>
        <ul className="flex flex-col divide-y divide-[var(--border-hairline)]/55">
          {CHAPTERS.map((ch) => {
            const list = getArticlesByChapter(ch.id);
            const done = list.filter((a) => completedArticles.includes(a.id)).length;
            const active = selectedChapterId === ch.id;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => {
                    setTurnDir('next');
                    setSelectedChapterId(ch.id);
                  }}
                  className={`w-full py-2 px-2 text-left flex items-baseline gap-2.5 transition-colors cursor-pointer ${
                    active ? 'bg-[var(--accent-gold)]/14 text-[var(--text-primary)]' : 'hover:bg-[var(--bg-card)]/60'
                  }`}
                >
                  <span className="font-display text-[13px] text-[var(--accent-gold-dark)] w-5 shrink-0 tabular-nums">
                    {ch.number}.
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[14.5px] truncate text-[var(--text-primary)]">
                        {ch.title}
                      </span>
                      <span className="text-[11px] font-editorial italic text-[var(--text-muted)] tabular-nums shrink-0">
                        s. {realPageOf(list[0].id)}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-[var(--text-muted)] tabular-nums">
                      {list.length} makale · {done} okundu
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );

  const chaptersRightPage = (
    <div className="h-full flex flex-col justify-between">
      <div>
        <div className="h-[clamp(115px,20vh,170px)] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-card)] mb-3">
          <img
            src={selectedChapter.image}
            alt={selectedChapter.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="font-display text-2xl text-[var(--text-primary)] mb-0.5">
          {selectedChapter.title}
        </h2>
        <p className="font-editorial italic text-[14.5px] text-[var(--text-secondary)] mb-2.5 line-clamp-1">
          {selectedChapter.description}
        </p>
        <ol className="flex flex-col">{chapterArticles.map((a) => renderDenseRow(a, true))}</ol>
      </div>
      <div className="pt-2.5">
        <button
          type="button"
          onClick={() => onOpenArticle(chapterArticles[0].id)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] text-[var(--bg-page)] text-[11px] font-medium tracking-[0.16em] uppercase cursor-pointer"
        >
          <span>Bu Bölümü Oku</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  /* ---------- MOBILE ZERO-SCROLL 3-PAGE COMPLETE INDEX (all 50 articles) ---------- */
  const mobileContent = (
    <div
      className="h-full flex flex-col justify-between overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="min-h-0 flex-1 overflow-hidden">
        <div className="flex items-baseline justify-between pb-1.5 mb-2 border-b border-[var(--border-gold)]">
          <h1 className="font-display text-lg tracking-[0.06em] text-[var(--text-primary)]">
            İÇİNDEKİLER (50)
          </h1>
          <span className="text-[10.5px] font-editorial italic text-[var(--text-muted)] tabular-nums">
            Sayfa {mobileIdx + 1}/{MOBILE_PAGES.length}
          </span>
        </div>
        {MOBILE_PAGES[mobileIdx].map((id) => renderChapterBlock(id, true))}
      </div>

      <div className="pt-2 flex items-center justify-center gap-2 shrink-0">
        {MOBILE_PAGES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setTurnDir(idx > mobileIdx ? 'next' : 'prev');
              setMobileIdx(idx);
            }}
            aria-label={`Mundarija sayfası ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === mobileIdx ? 'w-6 bg-[var(--accent-gold)]' : 'w-2 bg-[var(--border-hairline)]'
            }`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <OpenBookShell
      currentView="toc"
      leftPage={viewMode === 'all' ? allLeftPage : chaptersLeftPage}
      rightPage={viewMode === 'all' ? allRightPage : chaptersRightPage}
      mobileContent={mobileContent}
      mobilePageKey={`toc-m-${mobileIdx}`}
      leftPageNumber="ii"
      rightPageNumber="iii"
      leftFooterLabel="İÇİNDEKİLER (1–24)"
      rightFooterLabel="İÇİNDEKİLER (25–50)"
      leftHeaderLabel="Dizin · Bölüm I–III"
      rightHeaderLabel="Dizin · Bölüm IV–VII"
      turnAnim={turnDir}
      spreadKey={`toc-${viewMode}-${selectedChapterId}`}
      spreadEnter={turnDir}
      theme={theme}
      progressPercent={progressPercent}
      onNavigate={onNavigate}
      onToggleTheme={onToggleTheme}
      onPrevPage={handlePrev}
      prevLabel="Kapak"
      canPrev
      onNextPage={handleNext}
      nextLabel="1. Makale"
      canNext
    />
  );
}
