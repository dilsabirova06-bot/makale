export type ChapterId =
  | 'doga-ve-evren'
  | 'hayvanlar-dunyasi'
  | 'bilim-ve-teknoloji'
  | 'insan-ve-psikoloji'
  | 'tarih-ve-kultur'
  | 'gunluk-yasam'
  | 'ilginc-bilgiler';

export type RouteView =
  | 'cover'
  | 'toc'
  | 'reader'
  | 'library'
  | 'favorites'
  | 'about';

export interface Chapter {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  startPage: number;
  motif: string;
  accentHex: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface VocabItem {
  word: string;
  uzbek: string;
  example: string;
  level?: 'B1' | 'B2' | 'C1';
}

export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Article {
  id: string;
  number: number;
  chapterId: ChapterId;
  title: string;
  subtitle: string;
  level: 'B1' | 'B2' | 'B1–B2' | 'B2–C1';
  readTime: number;
  pageNumber: number;
  visualKey: string;
  figureCaption: string;
  photoImage?: string;
  sections: ArticleSection[];
  quote: string;
  didYouKnow: [string, string, string];
  vocabulary: VocabItem[];
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion, QuizQuestion, QuizQuestion];
}

export interface EnrichedVocabItem extends VocabItem {
  id: string;
  articleId: string;
  articleTitle: string;
  articleNumber: number;
  chapterId: ChapterId;
}

export interface QuizResult {
  score: number;
  total: number;
  completedAt: string;
}

export interface UserPreferences {
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  theme: 'light' | 'dark';
}
