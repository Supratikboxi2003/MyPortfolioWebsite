// Type definitions for all portfolio content.
// Editing the actual content? See: src/app/data/portfolio.data.ts

export interface Project {
  id: string;
  name: string;
  tagline: string; // one-line summary shown on the card
  period: string;
  category: string; // e.g. "AI / Voice", "Machine Learning"
  accentEmoji: string; // small icon shown on the card
  overview: string[]; // full description paragraphs (shown in modal)
  highlights: string[]; // bullet points of key features
  techStack: string[]; // technologies used
  role?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
  tech: string[];
}

export interface Certification {
  name: string;
  issuer?: string;
  icon: string; // small emoji shown on the card
}
