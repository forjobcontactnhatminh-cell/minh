export interface NavItem {
  label: string;
  path: string;
}

export interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  views: number;
  excerpt: string;
  imageUrl: string;
}

export interface Student {
  name: string;
  university: string;
  achievement: string;
  imageUrl: string;
}

export interface ScoreResult {
  subject: string;
  score: number;
  comment: string;
}

export interface StudentScoreProfile {
  name: string;
  class: string;
  sbd: string;
  ranking: string;
  scores: ScoreResult[];
}
