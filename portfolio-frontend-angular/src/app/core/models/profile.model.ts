export interface Profile {
  name: string;
  role: string;
  summary: { fr: string; en: string; };
  location: string;
  links: { github?: string; linkedin?: string; email?: string; calendly?: string; cvUrl?: string; };
}
