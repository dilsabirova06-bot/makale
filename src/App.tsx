import { useCallback, useEffect, useState } from 'react';
import { BookCover } from './components/BookCover';
import { BookReader } from './components/BookReader';
import {
  BookAboutSpread,
  BookFavoritesSpread,
  BookLibrarySpread,
} from './components/BookSpreads';
import { BookTOCSpread } from './components/BookTOCSpread';
import { ARTICLES, ARTICLE_MAP } from './data/articles';
import { useBookState } from './hooks/useBookState';
import type { RouteView } from './types/book';

function parseHash(): { view: RouteView; articleId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'cover') return { view: 'cover' };
  if (raw.startsWith('reader/')) {
    const id = raw.slice('reader/'.length);
    if (ARTICLE_MAP[id]) return { view: 'reader', articleId: id };
    return { view: 'reader' };
  }
  const valid: RouteView[] = ['toc', 'reader', 'library', 'favorites', 'about'];
  if (valid.includes(raw as RouteView)) return { view: raw as RouteView };
  return { view: 'cover' };
}

export default function App() {
  const state = useBookState();
  const [view, setView] = useState<RouteView>(() => parseHash().view);
  const [activeArticleId, setActiveArticleId] = useState<string>(() => {
    const parsed = parseHash();
    return parsed.articleId || state.lastArticleId || ARTICLES[0].id;
  });
  const [isOpeningCover, setIsOpeningCover] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setView(parsed.view);
      if (parsed.articleId) setActiveArticleId(parsed.articleId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (nextView: RouteView, articleId?: string) => {
      setView(nextView);
      if (nextView === 'reader') {
        const id = articleId || activeArticleId || ARTICLES[0].id;
        setActiveArticleId(id);
        state.recordOpenedArticle(id);
        window.location.hash = `#/reader/${id}`;
      } else if (nextView === 'cover') {
        window.location.hash = '#/cover';
      } else {
        window.location.hash = `#/${nextView}`;
      }
    },
    [activeArticleId, state]
  );

  const handleOpenBook = useCallback(() => {
    if (isOpeningCover) return;
    setIsOpeningCover(true);
    window.setTimeout(() => {
      setIsOpeningCover(false);
      navigate('toc');
    }, 920);
  }, [isOpeningCover, navigate]);

  const handleOpenArticle = useCallback((id: string) => navigate('reader', id), [navigate]);

  if (view === 'cover') {
    return (
      <BookCover
        isOpening={isOpeningCover}
        onOpen={handleOpenBook}
        progressPercent={state.progressPercent}
        completedCount={state.completedArticles.length}
        totalArticles={ARTICLES.length}
      />
    );
  }

  if (view === 'toc') {
    return (
      <BookTOCSpread
        completedArticles={state.completedArticles}
        bookmarks={state.bookmarks}
        progressPercent={state.progressPercent}
        theme={state.preferences.theme}
        onNavigate={(v) => navigate(v)}
        onToggleTheme={state.toggleTheme}
        onOpenArticle={handleOpenArticle}
      />
    );
  }

  if (view === 'reader') {
    return (
      <BookReader
        articleId={activeArticleId}
        bookmarks={state.bookmarks}
        completedArticles={state.completedArticles}
        preferences={state.preferences}
        progressPercent={state.progressPercent}
        onSelectArticle={handleOpenArticle}
        onToggleBookmark={state.toggleBookmark}
        onToggleCompleted={state.toggleCompleted}
        onSetFontSize={state.setFontSize}
        onToggleTheme={state.toggleTheme}
        onNavigate={(v) => navigate(v)}
      />
    );
  }

  if (view === 'library') {
    return (
      <BookLibrarySpread
        theme={state.preferences.theme}
        progressPercent={state.progressPercent}
        bookmarks={state.bookmarks}
        completedArticles={state.completedArticles}
        onNavigate={(v) => navigate(v)}
        onToggleTheme={state.toggleTheme}
        onOpenArticle={handleOpenArticle}
        onToggleBookmark={state.toggleBookmark}
      />
    );
  }

  if (view === 'favorites') {
    return (
      <BookFavoritesSpread
        theme={state.preferences.theme}
        progressPercent={state.progressPercent}
        bookmarks={state.bookmarks}
        recentArticles={state.recentArticles}
        completedArticles={state.completedArticles}
        onNavigate={(v) => navigate(v)}
        onToggleTheme={state.toggleTheme}
        onOpenArticle={handleOpenArticle}
        onToggleBookmark={state.toggleBookmark}
      />
    );
  }

  return (
    <BookAboutSpread
      theme={state.preferences.theme}
      progressPercent={state.progressPercent}
      onNavigate={(v) => navigate(v)}
      onToggleTheme={state.toggleTheme}
    />
  );
}
