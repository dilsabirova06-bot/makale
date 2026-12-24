import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  Search,
} from 'lucide-react';
import {
  ARTICLE_MAP,
  getArticleIndex,
  getArticlesByChapter,
  searchArticles,
} from '../data/articles';
import { BOOK_ASSETS } from '../data/assets';
import { CHAPTERS, CHAPTER_MAP } from '../data/categories';
import type { Article, ChapterId, RouteView } from '../types/book';
import { OpenBookShell } from './OpenBookShell';

interface BaseShellProps {
  theme: 'light' | 'dark';
  progressPercent: number;
  onNavigate: (view: RouteView) => void;
  onToggleTheme: () => void;
}

function realPageOf(articleId: string): number {
  const idx = Math.max(0, getArticleIndex(articleId));
  return idx * 4 + 1;
}

function PageDots({
  page,
  total,
  onChange,
  label,
}: {
  page: number;
  total: number;
  onChange: (next: number) => void;
  label: string;
}) {
  if (total <= 1) return null;
  return (
    <div className="pt-2.5 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] text-[var(--text-muted)] shrink-0">
      <button
        type="button"
        disabled={page <= 0}
        onClick={() => onChange(page - 1)}
        aria-label={`Önceki ${label} sayfası`}
        className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--border-hairline)] hover:border-[var(--accent-gold)] disabled:opacity-30 cursor-pointer"
      >
        <ArrowLeft className="w-3 h-3" />
        <span>Önceki</span>
      </button>
      <span className="font-editorial italic text-[13px] tabular-nums">
        {page + 1} / {total}
      </span>
      <button
        type="button"
        disabled={page >= total - 1}
        onClick={() => onChange(page + 1)}
        aria-label={`Sonraki ${label} sayfası`}
        className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--border-hairline)] hover:border-[var(--accent-gold)] disabled:opacity-30 cursor-pointer"
      >
        <span>Sonraki</span>
        <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}

/* ---------- 1. SEARCH & LIBRARY SPREAD ---------- */
interface LibrarySpreadProps extends BaseShellProps {
  bookmarks: string[];
  completedArticles: string[];
  onOpenArticle: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

const LIB_PER_PAGE = 8;

export function BookLibrarySpread({
  theme,
  progressPercent,
  bookmarks,
  completedArticles,
  onNavigate,
  onToggleTheme,
  onOpenArticle,
  onToggleBookmark,
}: LibrarySpreadProps) {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [page, setPage] = useState(0);
  const [turnDir, setTurnDir] = useState<'next' | 'prev'>('next');

  const results = useMemo(() => searchArticles(query, chapterFilter), [query, chapterFilter]);
  const totalPages = Math.max(1, Math.ceil(results.length / LIB_PER_PAGE));

  useEffect(() => {
    setPage(0);
  }, [query, chapterFilter]);

  const pageSlice = results.slice(page * LIB_PER_PAGE, page * LIB_PER_PAGE + LIB_PER_PAGE);

  const changePage = (next: number) => {
    setTurnDir(next > page ? 'next' : 'prev');
    setPage(next);
  };

  const leftPage = (
    <div className="h-full flex flex-col justify-between">
      <div>
        <p className="text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold-dark)] mb-1">
          Arama ve Keşif
        </p>
        <h1 className="font-display text-[22px] text-[var(--text-primary)] mb-1">
          Kitap İçinde Ara
        </h1>
        <p className="font-editorial italic text-[13.5px] text-[var(--text-secondary)] mb-3">
          Başlık, konu veya makale içeriğinde arayın.
        </p>

        <div className="relative mb-3.5">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Örn: gökkuşağı, kahve, volkan..."
            className="w-full pl-8 pr-3 py-2 text-[12px] bg-transparent border border-[var(--border-hairline)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
          />
        </div>

        <p className="text-[9.5px] tracking-[0.2em] uppercase text-[var(--text-muted)] mb-1.5">
          Bölüme Göre Süz
        </p>
        <div className="flex flex-col divide-y divide-[var(--border-hairline)]/55">
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`py-1.5 px-2 text-left text-[12px] flex items-center justify-between cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-[var(--accent-gold)]/14 text-[var(--text-primary)] font-medium'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)]/60'
            }`}
          >
            <span>Tüm Bölümler</span>
            <span className="text-xs font-editorial italic tabular-nums">50</span>
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterFilter(ch.id)}
              className={`py-1.5 px-2 text-left text-[12px] flex items-center justify-between cursor-pointer ${
                chapterFilter === ch.id
                  ? 'bg-[var(--accent-gold)]/14 text-[var(--text-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)]/60'
              }`}
            >
              <span className="truncate pr-2">
                <span className="text-[var(--accent-gold-dark)] mr-1.5 tabular-nums">{ch.number}.</span>
                {ch.title}
              </span>
              <span className="text-xs font-editorial italic tabular-nums shrink-0">
                {getArticlesByChapter(ch.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const rightPage = (
    <div className="h-full flex flex-col justify-between">
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2 mb-2 shrink-0">
          <span className="text-[9.5px] tracking-[0.2em] uppercase text-[var(--text-muted)] tabular-nums">
            {results.length} sonuç bulundu
          </span>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[11px] text-[var(--accent-gold-dark)] hover:underline cursor-pointer"
            >
              Temizle
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)] py-10 text-center">
            Aradığınız ifadeyle eşleşen makale bulunamadı.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]/60 flex-1 flex flex-col justify-start">
            {pageSlice.map((article) => {
              const done = completedArticles.includes(article.id);
              const saved = bookmarks.includes(article.id);
              return (
                <div key={article.id} className="py-1.5 flex items-start justify-between gap-2.5 group">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <p className="text-[9.5px] text-[var(--text-muted)] tabular-nums leading-tight">
                      {String(article.number).padStart(2, '0')} · {CHAPTER_MAP[article.chapterId].shortTitle} · s.{' '}
                      {realPageOf(article.id)}
                    </p>
                    <h3 className="font-display text-[13.5px] text-[var(--text-primary)] group-hover:text-[var(--accent-gold-dark)] leading-snug truncate">
                      {article.title}
                    </h3>
                    <p className="text-[10.5px] text-[var(--text-secondary)] truncate leading-tight">
                      {article.subtitle}
                    </p>
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0 pt-2">
                    {done && <Check className="w-3.5 h-3.5 text-[#4E6B5C]" aria-label="Okundu" />}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(article.id)}
                      aria-label="Kaydet"
                      className="text-[var(--text-muted)] hover:text-[var(--accent-gold-dark)] cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <PageDots page={page} total={totalPages} onChange={changePage} label="sonuç" />
    </div>
  );

  return (
    <OpenBookShell
      currentView="library"
      leftPage={leftPage}
      rightPage={rightPage}
      leftPageNumber="iv"
      rightPageNumber={`v${page > 0 ? `.${page + 1}` : ''}`}
      leftFooterLabel="ARAMA"
      rightFooterLabel="50 Makale"
      turnAnim={turnDir}
      spreadKey={`lib-${chapterFilter}-${page}`}
      spreadEnter={turnDir}
      theme={theme}
      progressPercent={progressPercent}
      onNavigate={onNavigate}
      onToggleTheme={onToggleTheme}
      onPrevPage={page > 0 ? () => changePage(page - 1) : () => onNavigate('toc')}
      prevLabel={page > 0 ? 'Önceki' : 'İçindekiler'}
      canPrev
      onNextPage={page < totalPages - 1 ? () => changePage(page + 1) : undefined}
      nextLabel="Sonraki"
      canNext={page < totalPages - 1}
    />
  );
}

/* ---------- 2. FAVORITES & READING HISTORY SPREAD ---------- */
interface FavSpreadProps extends BaseShellProps {
  bookmarks: string[];
  recentArticles: string[];
  completedArticles: string[];
  onOpenArticle: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

const FAV_PER_PAGE = 10;

export function BookFavoritesSpread({
  theme,
  progressPercent,
  bookmarks,
  recentArticles,
  completedArticles,
  onNavigate,
  onToggleTheme,
  onOpenArticle,
  onToggleBookmark,
}: FavSpreadProps) {
  const [favPage, setFavPage] = useState(0);
  const [histPage, setHistPage] = useState(0);
  const [turnDir, setTurnDir] = useState<'next' | 'prev'>('next');

  const favList = bookmarks.map((id) => ARTICLE_MAP[id]).filter((a): a is Article => Boolean(a));
  const recentList = recentArticles.map((id) => ARTICLE_MAP[id]).filter((a): a is Article => Boolean(a));

  const favTotal = Math.max(1, Math.ceil(favList.length / FAV_PER_PAGE));
  const histTotal = Math.max(1, Math.ceil(recentList.length / FAV_PER_PAGE));

  const favSlice = favList.slice(favPage * FAV_PER_PAGE, favPage * FAV_PER_PAGE + FAV_PER_PAGE);
  const histSlice = recentList.slice(histPage * FAV_PER_PAGE, histPage * FAV_PER_PAGE + FAV_PER_PAGE);

  const leftPage = (
    <div className="h-full flex flex-col justify-between">
      <div>
        <p className="text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold-dark)] mb-1">
          Kişisel Raf
        </p>
        <h1 className="font-display text-[22px] text-[var(--text-primary)] mb-3">
          Favorilerim
        </h1>
        {favList.length === 0 ? (
          <p className="text-[12.5px] leading-relaxed text-[var(--text-muted)]">
            Henüz favori eklemediniz. Makale okurken “Kaydet” düğmesine basarak bu sayfada toplayabilirsiniz.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {favSlice.map((article) => (
              <div key={article.id} className="py-1.5 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="text-left group cursor-pointer min-w-0"
                >
                  <p className="text-[9.5px] text-[var(--text-muted)] tabular-nums leading-tight">
                    {CHAPTER_MAP[article.chapterId].shortTitle} · s. {realPageOf(article.id)}
                  </p>
                  <p className="font-display text-[13.5px] text-[var(--text-primary)] group-hover:text-[var(--accent-gold-dark)] truncate leading-snug">
                    {article.title}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(article.id)}
                  className="text-[10px] text-[var(--text-muted)] hover:text-[#9A4A3A] cursor-pointer shrink-0"
                >
                  Kaldır
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <PageDots
        page={favPage}
        total={favTotal}
        onChange={(p) => {
          setTurnDir(p > favPage ? 'next' : 'prev');
          setFavPage(p);
        }}
        label="favori"
      />
    </div>
  );

  const rightPage = (
    <div className="h-full flex flex-col justify-between">
      <div>
        <p className="inline-flex items-center gap-1.5 text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold-dark)] mb-1">
          <Clock className="w-3 h-3" />
          <span>Son Açılanlar</span>
        </p>
        <h2 className="font-display text-[22px] text-[var(--text-primary)] mb-3">
          Okuma Geçmişim
        </h2>
        {recentList.length === 0 ? (
          <p className="text-[12.5px] leading-relaxed text-[var(--text-muted)]">
            Henüz açılan makale yok. Okumaya başladığınızda burada listelenir.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {histSlice.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onOpenArticle(article.id)}
                className="w-full py-1.5 flex items-center justify-between gap-2.5 text-left group cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[9.5px] text-[var(--text-muted)] tabular-nums leading-tight">
                    Makale {String(article.number).padStart(2, '0')} · s. {realPageOf(article.id)}
                  </p>
                  <p className="font-display text-[13.5px] text-[var(--text-primary)] group-hover:text-[var(--accent-gold-dark)] truncate leading-snug">
                    {article.title}
                  </p>
                </div>
                {completedArticles.includes(article.id) ? (
                  <Check className="w-3.5 h-3.5 text-[#4E6B5C] shrink-0" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-gold-dark)] shrink-0" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <PageDots
        page={histPage}
        total={histTotal}
        onChange={(p) => {
          setTurnDir(p > histPage ? 'next' : 'prev');
          setHistPage(p);
        }}
        label="geçmiş"
      />
    </div>
  );

  return (
    <OpenBookShell
      currentView="favorites"
      leftPage={leftPage}
      rightPage={rightPage}
      leftPageNumber="vi"
      rightPageNumber="vii"
      leftFooterLabel="FAVORİLERİM"
      rightFooterLabel="GEÇMİŞ"
      turnAnim={turnDir}
      spreadKey={`fav-${favPage}-${histPage}`}
      spreadEnter={turnDir}
      theme={theme}
      progressPercent={progressPercent}
      onNavigate={onNavigate}
      onToggleTheme={onToggleTheme}
      onPrevPage={() => onNavigate('toc')}
      prevLabel="İçindekiler"
      canPrev
    />
  );
}

/* ---------- 3. ABOUT BOOK & AUTHOR SPREAD ---------- */
export function BookAboutSpread({
  theme,
  progressPercent,
  onNavigate,
  onToggleTheme,
}: BaseShellProps) {
  const leftPage = (
    <div className="h-full flex flex-col justify-between gap-3">
      <div className="shrink-0">
        <p className="text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold-dark)] mb-1">
          Kitap Hakkında
        </p>
        <h1 className="font-display text-[23px] font-bold text-[#1F1B18] mb-1">
          GÜNLÜK MAKALE
        </h1>
        <p className="font-editorial italic text-[14.5px] text-[var(--text-secondary)]">
          “Her gün yeni bir bilgi, her gün yeni bir keşif.”
        </p>
      </div>
      <div className="flex-1 min-h-[140px] max-h-[275px] w-full overflow-hidden border border-[var(--border-hairline)]">
        <img
          src={BOOK_ASSETS.humanMind}
          alt="Açık kitap ve dolma kalem"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
      <p className="book-prose text-[12px] leading-[1.6] text-[var(--text-secondary)] shrink-0">
        <strong>GÜNLÜK MAKALE</strong>, meraklı okurlar için hazırlanmış A4 baskı kalitesinde resimli bir Türkçe makale kitabıdır. Doğa, hayvanlar dünyası, bilim, insan zihni, tarih, günlük yaşam ve ilginç keşifler üzerine yedi bölümde 50 özgün makale içerir. Her makale, fotoğraflar ve bilimsel şemalar eşliğinde baştan sona akıcı bir okuma deneyimi sunar.
      </p>
    </div>
  );

  const rightPage = (
    <div className="h-full flex flex-col justify-center">
      <div className="text-center mb-5 pb-4 border-b border-[var(--border-hairline)]">
        <p className="text-[9.5px] tracking-[0.24em] uppercase text-[#6D5C4E] mb-1">
          Yazar Hakkında
        </p>
        <h2 className="font-display text-[24px] font-bold text-[#1F1B18]">Dilnoza Sabirova</h2>
        <p className="font-editorial italic text-[14px] text-[#6F645A] mt-1">
          Editör ve Derleyici · Cilt I
        </p>
      </div>
      <p className="book-prose text-[12px] leading-[1.65] text-[var(--text-secondary)] mb-3">
        Bilgiye ulaşmanın en keyifli yolunun özenle hazırlanmış, güvenilir ve görsel açıdan zengin makaleler okumaktan geçtiği inancıyla derlenen bu kitap, her sayfada yeni bir merak kapısı aralamayı amaçlar.
      </p>
      <p className="book-prose text-[12px] leading-[1.65] text-[var(--text-secondary)] mb-5">
        İster ekranda iki sayfa yan yana okuyun, ister dilediğiniz makaleyi A4 PDF olarak yazdırıp fiziksel bir ansiklopedi sayfası gibi saklayın.
      </p>
      <div className="text-center">
        <button
          type="button"
          onClick={() => onNavigate('toc')}
          className="inline-flex items-center gap-2 px-5 py-2 bg-[var(--text-primary)] text-[var(--bg-page)] text-[11px] font-medium tracking-[0.16em] uppercase cursor-pointer"
        >
          <span>İçindekilere Dön</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <OpenBookShell
      currentView="about"
      leftPage={leftPage}
      rightPage={rightPage}
      leftPageNumber="viii"
      rightPageNumber="ix"
      leftFooterLabel="KÜNYE"
      rightFooterLabel="YAZAR"
      spreadKey="about"
      theme={theme}
      progressPercent={progressPercent}
      onNavigate={onNavigate}
      onToggleTheme={onToggleTheme}
      onPrevPage={() => onNavigate('toc')}
      prevLabel="İçindekiler"
      canPrev
    />
  );
}
