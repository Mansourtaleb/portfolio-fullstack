export interface Project {
  id?: string;
  slug: string;
  title: { fr: string; en: string; };
  description: { fr: string; en: string; };
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  coverUrl?: string;
  featured?: boolean;
  metrics?: { label: string; value: number | string; unit?: string }[];
  dates?: { start?: string; end?: string };
}
