import { useState, useRef, useCallback } from 'react';
import { analyzeResume } from '../api/analyzeResume';
import type { AnalyzeResponse, LoadingStatus } from '../types';

const LOADING_MESSAGES = [
  'Parsing resume structure…',
  'Mapping to job requirements…',
  'Calculating ATS score…',
  'Generating improvements…',
];

interface UseAnalyzeReturn {
  analyze: (resumeText: string, jobDescription: string) => Promise<void>;
  result: AnalyzeResponse | null;
  status: LoadingStatus;
  error: string;
  loadingMsg: string;
  reset: () => void;
}

export function useAnalyze(): UseAnalyzeReturn {
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [status, setStatus] = useState<LoadingStatus>('idle');
  const [error, setError] = useState('');
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reset = useCallback(() => {
    setResult(null);
    setStatus('idle');
    setError('');
  }, []);

  const analyze = useCallback(async (resumeText: string, jobDescription: string) => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError('Please upload a resume PDF and paste a job description.');
      return;
    }
    setError('');
    setStatus('loading');
    setResult(null);

    let msgIndex = 0;
    setLoadingMsg(LOADING_MESSAGES[0]);
    intervalRef.current = setInterval(() => {
      msgIndex = (msgIndex + 1) % LOADING_MESSAGES.length;
      setLoadingMsg(LOADING_MESSAGES[msgIndex]);
    }, 1800);

    try {
      const data = await analyzeResume({ resumeText, jobDescription });
      setResult(data);
      setStatus('success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Analysis failed. Please try again.';
      setError(msg);
      setStatus('error');
    } finally {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  }, []);

  return { analyze, result, status, error, loadingMsg, reset };
}
