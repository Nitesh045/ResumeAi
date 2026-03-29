import { useState, useCallback } from 'react';

// Augment window for pdf.js loaded via CDN
declare global {
  interface Window {
    pdfjsLib: any;
  }
}

interface UsePdfExtractReturn {
  extractText: (file: File) => Promise<string>;
  extracting: boolean;
  extractError: string | null;
}

export function usePdfExtract(): UsePdfExtractReturn {
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);

  const extractText = useCallback(async (file: File): Promise<string> => {
    setExtracting(true);
    setExtractError(null);
    try {
      const pdfjsLib = window.pdfjsLib;
      if (!pdfjsLib) throw new Error('PDF.js not loaded');
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let text = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map((item: { str: string }) => item.str).join(' ') + '\n';
      }
      return text;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to extract PDF text';
      setExtractError(msg);
      throw err;
    } finally {
      setExtracting(false);
    }
  }, []);

  return { extractText, extracting, extractError };
}
