import React, { useState } from 'react';
import { Transaction, ProcessingStatus } from './types';
import FileUploader from './components/FileUploader';
import ResultsTable from './components/ResultsTable';
import { extractTransactionsFromMedia } from './services/geminiService';
import { Receipt, ShieldCheck, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<ProcessingStatus>({ status: 'idle' });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentFileName, setCurrentFileName] = useState<string>('');

  const handleFileSelect = async (base64: string, mimeType: string, fileName: string) => {
    setStatus({ status: 'processing' });
    setCurrentFileName(fileName);
    setTransactions([]);

    try {
      const data = await extractTransactionsFromMedia(base64, mimeType);
      
      // Sort transactions by date descending
      const sortedData = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      setTransactions(sortedData);
      setStatus({ status: 'success' });
    } catch (err: any) {
      console.error(err);
      setStatus({ 
        status: 'error', 
        message: err.message || "Failed to extract data. Please try again or use a clearer file." 
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 mb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                    <Receipt className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                    BankStatement<span className="text-blue-600">OCR</span>
                </h1>
            </div>
            <div className="text-sm font-medium text-slate-500 hidden sm:flex items-center gap-4">
                <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Private & Secure</span>
                <span className="flex items-center gap-1"><Zap className="w-4 h-4" /> Powered by Gemini 3 Pro</span>
            </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        {transactions.length === 0 && (
            <div className="text-center mb-12">
                <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                    Turn Bank Statements into <span className="text-blue-600">Actionable Data</span>
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Upload your PDF statements or images. Our AI instantly extracts transactions, categories, and amounts into a clean CSV format.
                </p>
            </div>
        )}

        {/* Upload Section */}
        <div className={transactions.length > 0 ? "mb-8" : "mb-16"}>
             <FileUploader 
                onFileSelect={handleFileSelect} 
                isProcessing={status.status === 'processing'} 
             />
             
             {status.status === 'error' && (
                 <div className="max-w-2xl mx-auto mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center">
                     <p className="font-semibold">Extraction Failed</p>
                     <p className="text-sm">{status.message}</p>
                 </div>
             )}
        </div>

        {/* Results Section */}
        {status.status === 'success' && transactions.length > 0 && (
            <ResultsTable transactions={transactions} fileName={currentFileName} />
        )}

        {/* Empty State / Features (only shown when no data) */}
        {transactions.length === 0 && status.status !== 'processing' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                        <Receipt className="w-5 h-5 text-indigo-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Smart Extraction</h3>
                    <p className="text-sm text-slate-500">
                        Automatically ignores headers, totals, and junk text. Captures only the transactions you need.
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                     <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-4">
                        <Zap className="w-5 h-5 text-emerald-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Auto-Categorization</h3>
                    <p className="text-sm text-slate-500">
                        Gemini AI identifies merchants and assigns categories like 'Groceries', 'Transport', or 'Utilities'.
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                     <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center mb-4">
                        <ShieldCheck className="w-5 h-5 text-rose-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Clean Formatting</h3>
                    <p className="text-sm text-slate-500">
                        Dates are standardized (YYYY-MM-DD) and amounts are signed (+/-) for instant spreadsheet use.
                    </p>
                </div>
            </div>
        )}

      </main>
    </div>
  );
};

export default App;
