export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  imageSrc: string;
  summary: string;
  mdFile: () => Promise<{ default: string }>;
}
