import React, { useRef, useState, useCallback } from 'react';
import { usePdfExtract } from '../hooks/usePdfExtract';

interface UploadZoneProps {
  onTextExtracted: (text: string) => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onTextExtracted }) => {
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { extractText, extracting } = usePdfExtract();

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file || file.type !== 'application/pdf') return;
      try {
        const text = await extractText(file);
        setFileName(file.name);
        onTextExtracted(text);
      } catch {
        // error handled in hook
      }
    },
    [extractText, onTextExtracted]
  );

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

  return (
    <div>
      <div className="card-title">Resume PDF</div>
      <div
        className={`dropzone${dragging ? ' active' : ''}${fileName ? ' has-file' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          style={{ display: 'none' }}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {extracting ? (
          <>
            <div className="drop-icon">⏳</div>
            <div className="drop-label">Extracting text…</div>
          </>
        ) : fileName ? (
          <>
            <div className="drop-icon">✅</div>
            <div className="file-name">{fileName}</div>
            <div className="drop-hint">Click to replace</div>
          </>
        ) : (
          <>
            <div className="drop-icon">📄</div>
            <div className="drop-label">
              <strong>Drop your PDF here</strong>
              <br />or click to browse
            </div>
            <div className="drop-hint">PDF format only</div>
          </>
        )}
      </div>
    </div>
  );
};

export default UploadZone;
