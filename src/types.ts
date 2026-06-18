export interface User {
  name: string;
  email: string;
}

export interface Session {
  isLoggedIn: boolean;
  user: User | null;
}

export interface AnalysisResult {
  score: number; // 0-100 ATS Score
  matchRate: number; // percent
  summary: string;
  strengths: string[];
  weaknesses: string[];
  keywordsFound: string[];
  keywordsMissing: string[];
  recommendations: string[];
  formattingTips: string[];
  suggestedRoles: string[];
}
