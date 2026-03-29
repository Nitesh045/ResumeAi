export interface AnalyzeRequest {
  resumeText: string;
  jobDescription: string;
}

export interface AnalyzeResponse {
  atsScore: number;
  missingKeywords: string[];
  suggestions: string[];
  improvedSummary: string;
}

export type LoadingStatus = 'idle' | 'loading' | 'success' | 'error';
