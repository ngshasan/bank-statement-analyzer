export interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: string;
  notes: string;
}

export interface ProcessingStatus {
  status: 'idle' | 'uploading' | 'processing' | 'success' | 'error';
  message?: string;
}

export enum FileType {
  PDF = 'application/pdf',
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  WEBP = 'image/webp',
}
