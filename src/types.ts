export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  cols: string;
}

export interface JournalEntry {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  date: string;
}

export interface Stat {
  value: string;
  label: string;
}