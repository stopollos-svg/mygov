
export type SectionId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q';

export interface StandingOrderSection {
  id: SectionId;
  title: string;
  subsections: string[];
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
}

export interface UserProfile {
  jobTitle: string;
  salaryScale: string;
  cadre: string;
  supervisor: string;
}

export interface JobDescription {
  id: string;
  title: string;
  salaryScale: string;
  reportsTo: string;
  purpose: string;
  keyDuties: string[];
  competencies: string[];
  requirements: string[];
  cadre: 'Health' | 'Accounts' | 'Administrative' | 'General';
  keywords?: string[]; // Added for smarter matching
  progression?: {
    nextLevelId: string;
    yearsRequired: number;
  };
}

export interface ConstitutionChapter {
  id: number;
  title: string;
  articles: string[];
}

export interface PDMPillar {
  id: number;
  title: string;
  description: string;
  objective: string;
  activities: string[];
}
