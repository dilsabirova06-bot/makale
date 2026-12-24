import type { Article } from '../types/book';
import { ENRICHMENT_PART1 } from './enrichment/part1';
import { ENRICHMENT_PART2 } from './enrichment/part2';
import { ENRICHMENT_PART3 } from './enrichment/part3';
import type { ArticleEnrichment } from './enrichment/types';

export type { ArticleEnrichment, KeyFactStat } from './enrichment/types';

export const ARTICLE_ENRICHMENT_MAP: Record<string, ArticleEnrichment> = {
  ...ENRICHMENT_PART1,
  ...ENRICHMENT_PART2,
  ...ENRICHMENT_PART3,
};

export function getArticleEnrichment(article: Article): ArticleEnrichment {
  const existing = ARTICLE_ENRICHMENT_MAP[article.id];
  if (existing) return existing;

  return {
    deepHeading: `${article.title} — Yakından Bakış`,
    deepParagraphs: [
      article.sections[0]?.paragraphs[0] ?? article.subtitle,
      article.sections[1]?.paragraphs[0] ?? article.quote,
    ],
    stats: [
      { label: 'Bölüm', value: article.chapterId.replace(/-/g, ' ') },
      { label: 'Okuma Süresi', value: `${article.readTime} dk` },
      { label: 'Makale No', value: String(article.number).padStart(2, '0') },
      { label: 'Alt Başlık', value: `${article.sections.length}` },
    ],
    sideArticle: {
      title: 'Kısa Bilgi',
      body: article.didYouKnow[0] ?? article.subtitle,
    },
    secondSideArticle: {
      title: 'Ek Not',
      body: article.didYouKnow[1] ?? article.figureCaption,
    },
    observationTip: article.didYouKnow[2] ?? article.quote,
  };
}
