import type { AnalyzeRequest, AnalyzeResponse } from '../types';

const API_URL = 'https://resume-bakend.vercel.app/api/analyze';

export async function analyzeResume(payload: AnalyzeRequest): Promise<AnalyzeResponse> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const data: AnalyzeResponse = await response.json();
  return data;
}
