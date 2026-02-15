
export enum Language {
  ENGLISH = 'English',
  HINDI = 'हिन्दी',
  TELUGU = 'తెలుగు'
}

export interface UserProfile {
  name: string;
  age: number;
  state: string;
  occupation: string;
  language: Language;
}

export interface Opportunity {
  id: string;
  title: string;
  category: 'Scheme' | 'Job' | 'Scholarship' | 'Alert';
  description: string;
  eligibility: string[];
  link?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  type: 'text' | 'voice' | 'document';
}

export interface DocumentAnalysis {
  type: string;
  summary: string;
  importantDates: string[];
  actionRequired: string;
}
