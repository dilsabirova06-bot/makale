import type { Article, ChapterId } from '../types/book';
import { CHAPTER_1_ARTICLES } from './articles/chapter1';
import { CHAPTER_2_ARTICLES } from './articles/chapter2';
import { CHAPTER_3_ARTICLES } from './articles/chapter3';
import { CHAPTER_4_ARTICLES } from './articles/chapter4';
import { CHAPTER_5_ARTICLES } from './articles/chapter5';
import { CHAPTER_6_ARTICLES } from './articles/chapter6';
import { CHAPTER_7_ARTICLES } from './articles/chapter7';

export const ARTICLES: Article[] = [
  ...CHAPTER_1_ARTICLES,
  ...CHAPTER_2_ARTICLES,
  ...CHAPTER_3_ARTICLES,
  ...CHAPTER_4_ARTICLES,
  ...CHAPTER_5_ARTICLES,
  ...CHAPTER_6_ARTICLES,
  ...CHAPTER_7_ARTICLES,
];

export const ARTICLE_MAP = Object.fromEntries(ARTICLES.map((a) => [a.id, a])) as Record<
  string,
  Article
>;

export function getArticlesByChapter(chapterId: ChapterId): Article[] {
  return ARTICLES.filter((a) => a.chapterId === chapterId);
}

export function getArticleIndex(articleId: string): number {
  return ARTICLES.findIndex((a) => a.id === articleId);
}

export function getDailyFeaturedArticle(date = new Date()): Article {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return ARTICLES[dayOfYear % ARTICLES.length];
}

export function searchArticles(query: string, chapterId: ChapterId | 'all' = 'all'): Article[] {
  const normalized = query.trim().toLocaleLowerCase('tr-TR');
  return ARTICLES.filter((article) => {
    if (chapterId !== 'all' && article.chapterId !== chapterId) {
      return false;
    }
    if (!normalized) return true;
    const hay = [
      article.title,
      article.subtitle,
      article.quote,
      ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');
    return hay.includes(normalized);
  });
}
