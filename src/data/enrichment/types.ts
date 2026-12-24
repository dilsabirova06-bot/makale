export interface KeyFactStat {
  label: string;
  value: string;
}

export interface ArticleEnrichment {
  deepHeading: string;
  deepParagraphs: string[];
  stats: [KeyFactStat, KeyFactStat, KeyFactStat, KeyFactStat];
  sideArticle: {
    title: string;
    body: string;
  };
  secondSideArticle: {
    title: string;
    body: string;
  };
  observationTip: string;
}
