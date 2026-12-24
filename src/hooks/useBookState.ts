import { useCallback, useEffect, useMemo } from 'react';
import { ARTICLES } from '../data/articles';
import type { UserPreferences } from '../types/book';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_PREFS: UserPreferences = {
  fontSize: 'md',
  theme: 'light',
};

const EMPTY_STRING_ARRAY: string[] = [];

export function useBookState() {
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('gm_bookmarks_v1', EMPTY_STRING_ARRAY);
  const [completedArticles, setCompletedArticles] = useLocalStorage<string[]>('gm_completed_v1', EMPTY_STRING_ARRAY);
  const [recentArticles, setRecentArticles] = useLocalStorage<string[]>('gm_recent_v1', EMPTY_STRING_ARRAY);
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>('gm_prefs_v1', DEFAULT_PREFS);
  const [lastArticleId, setLastArticleId] = useLocalStorage<string>('gm_last_article_v1', ARTICLES[0].id);

  // Sync Tailwind v4 class-based dark mode on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [preferences.theme]);

  const toggleBookmark = useCallback(
    (articleId: string) => {
      setBookmarks((prev) =>
        prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [articleId, ...prev]
      );
    },
    [setBookmarks]
  );

  const toggleCompleted = useCallback(
    (articleId: string) => {
      setCompletedArticles((prev) =>
        prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
      );
    },
    [setCompletedArticles]
  );

  const recordOpenedArticle = useCallback(
    (articleId: string) => {
      setLastArticleId(articleId);
      setRecentArticles((prev) => [articleId, ...prev.filter((id) => id !== articleId)].slice(0, 12));
    },
    [setLastArticleId, setRecentArticles]
  );

  const setFontSize = useCallback(
    (fontSize: UserPreferences['fontSize']) => {
      setPreferences((prev) => ({ ...prev, fontSize }));
    },
    [setPreferences]
  );

  const toggleTheme = useCallback(() => {
    setPreferences((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, [setPreferences]);

  const progressPercent = useMemo(() => {
    if (ARTICLES.length === 0) return 0;
    return Math.round((completedArticles.length / ARTICLES.length) * 100);
  }, [completedArticles.length]);

  return {
    bookmarks,
    completedArticles,
    recentArticles,
    preferences,
    lastArticleId,
    progressPercent,
    toggleBookmark,
    toggleCompleted,
    recordOpenedArticle,
    setFontSize,
    toggleTheme,
  };
}
