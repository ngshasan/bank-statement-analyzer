import { Transaction } from '../types';

export const generateCSV = (transactions: Transaction[]): string => {
  const headers = ['Date', 'Description', 'Amount', 'Category', 'Notes'];
  
  const rows = transactions.map(t => {
    // Escape quotes in description/notes and wrap in quotes
    const cleanDesc = `"${(t.description || '').replace(/"/g, '""')}"`;
    const cleanNotes = `"${(t.notes || '').replace(/"/g, '""')}"`;
    const cleanCat = `"${(t.category || '').replace(/"/g, '""')}"`;
    
    return [
      t.date,
      cleanDesc,
      t.amount.toFixed(2), // Ensure consistent decimal format
      cleanCat,
      cleanNotes
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
};

export const downloadCSV = (csvContent: string, filename: string = 'transactions.csv') => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};