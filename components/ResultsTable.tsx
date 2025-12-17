import React, { useState } from 'react';
import { Transaction } from '../types';
import { Download, Copy, Check, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { generateCSV, downloadCSV } from '../utils/csvUtils';

interface ResultsTableProps {
  transactions: Transaction[];
  fileName: string;
}

const ResultsTable: React.FC<ResultsTableProps> = ({ transactions, fileName }) => {
  const [copied, setCopied] = useState(false);

  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const handleCopy = () => {
    const csv = generateCSV(transactions);
    navigator.clipboard.writeText(csv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const csv = generateCSV(transactions);
    downloadCSV(csv, `extracted-${fileName.replace(/\.[^/.]+$/, "")}.csv`);
  };

  if (transactions.length === 0) return null;

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in">
      
      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <DollarSign className="w-4 h-4" /> Net Total
          </div>
          <div className={`text-2xl font-bold ${(totalIncome + totalExpense) >= 0 ? 'text-slate-800' : 'text-red-600'}`}>
            ${(totalIncome + totalExpense).toFixed(2)}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 text-sm text-emerald-600 mb-1">
            <TrendingUp className="w-4 h-4" /> Total Deposits
          </div>
          <div className="text-2xl font-bold text-emerald-700">
            +${totalIncome.toFixed(2)}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
           <div className="flex items-center gap-2 text-sm text-rose-600 mb-1">
            <TrendingDown className="w-4 h-4" /> Total Expenses
          </div>
          <div className="text-2xl font-bold text-rose-700">
            ${totalExpense.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
        <h2 className="text-xl font-bold text-slate-800">
          Extracted Transactions <span className="text-sm font-normal text-slate-500 ml-2">({transactions.length} items)</span>
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied CSV' : 'Copy CSV'}
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col max-h-[600px]">
        <div className="overflow-x-auto custom-scrollbar flex-grow">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-semibold sticky top-0 z-10 border-b border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <tr>
                <th className="px-6 py-4 w-32">Date</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 w-40">Category</th>
                <th className="px-6 py-4 w-48">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((t, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 text-slate-600 font-mono text-xs">{t.date}</td>
                  <td className="px-6 py-3 text-slate-900 font-medium max-w-xs truncate" title={t.description}>{t.description}</td>
                  <td className={`px-6 py-3 text-right font-medium font-mono ${t.amount < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {t.amount > 0 ? '+' : ''}{t.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      {t.category || 'Uncategorized'}
                    </span>
                  </td>
                   <td className="px-6 py-3 text-slate-500 text-xs italic max-w-xs truncate">{t.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 text-xs text-center text-slate-400">
        Review all extracted data before use. AI extraction may contain errors.
      </p>
    </div>
  );
};

export default ResultsTable;
