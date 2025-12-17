import React, { useCallback, useState } from 'react';
import { Upload, FileText, AlertCircle, Loader2 } from 'lucide-react';
import { FileType } from '../types';

interface FileUploaderProps {
  onFileSelect: (base64: string, mimeType: string, fileName: string) => void;
  isProcessing: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, isProcessing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const processFile = (file: File) => {
    setError(null);
    const validTypes = Object.values(FileType) as string[];
    
    if (!validTypes.includes(file.type)) {
      setError("Unsupported file type. Please upload a PDF, JPG, or PNG.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) { // 20MB limit
      setError("File size too large. Please upload a file smaller than 20MB.");
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the Data-URL declaration (e.g., "data:image/png;base64,") to get pure base64
      const base64 = result.split(',')[1];
      onFileSelect(base64, file.type, file.name);
    };
    reader.onerror = () => {
      setError("Failed to read file.");
    };
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div 
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all duration-200 ease-in-out
          ${dragActive ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-white"}
          ${isProcessing ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-blue-400 hover:bg-slate-50"}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          onChange={handleChange}
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          disabled={isProcessing}
        />
        
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-500">
            {isProcessing ? (
                <>
                    <Loader2 className="w-12 h-12 mb-4 text-blue-500 animate-spin" />
                    <p className="text-sm font-medium">Processing document with Gemini 3 Pro...</p>
                    <p className="text-xs mt-2 text-slate-400">This might take up to 30 seconds for large PDFs</p>
                </>
            ) : (
                <>
                    <div className="p-4 bg-blue-50 rounded-full mb-4">
                        <Upload className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="mb-2 text-lg font-medium text-slate-700">
                        <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-sm text-slate-500">PDF, JPG or PNG (Bank Statements)</p>
                </>
            )}
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 text-sm text-red-700 bg-red-50 rounded-lg flex items-center gap-2 border border-red-200">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUploader;
