import type { ChangeEvent } from 'react';
import uploadIcon from '../../../assets/incident-report/upload.png';

interface EvidenceDropzoneProps {
  files: string[];
  onChange: (files: string[]) => void;
}

/** Dashed "Take Photo, Record Video, or Upload" area on step 03.4. UI only: files are listed, not uploaded. */
export function EvidenceDropzone({ files, onChange }: EvidenceDropzoneProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(Array.from(event.target.files ?? [], (file) => file.name));
  };

  return (
    <label className="flex h-evidence-h cursor-pointer flex-col items-center justify-center rounded-slide border-2 border-dashed border-outline bg-white transition-colors focus-within:border-primary hover:border-primary">
      <input type="file" accept="image/*,video/*" multiple className="sr-only" onChange={handleChange} />
      <img src={uploadIcon} alt="" className="size-13.5" />
      <span className="mt-4 text-label font-bold text-navy">Take Photo, Record Video, or Upload</span>
      <span className="mt-1.5 max-w-3/4 truncate text-caption text-placeholder">
        {files.length > 0
          ? `${files.length} selected: ${files.join(', ')}`
          : 'Supports JPG, PNG, MP4, MOV (Max 50MB) • Helps dispatch verify faster'}
      </span>
    </label>
  );
}
