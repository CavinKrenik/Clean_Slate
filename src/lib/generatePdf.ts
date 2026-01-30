import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Transaction, CategoryBreakdown } from '../types';

export function generatePdf(
  transactions: Transaction[],
  categoryBreakdown: CategoryBreakdown[],
  stats: {
    totalSpent: number;
    totalIncome: number;
    totalRefunds: number;
    avgDaily: number;
    topCategory: string;
    dateRange: string;
    fileName: string;
  }
) {
  const doc = new jsPDF();
  const fmt = (n: number) =>
    '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Header
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Clean-Slate Budget Report', 14, 22);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 14, 30);
  doc.text(`Source: ${stats.fileName}`, 14, 36);
  doc.text(`Period: ${stats.dateRange}`, 14, 42);

  // Divider
  doc.setDrawColor(200);
  doc.line(14, 46, 196, 46);

  // Summary section
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0);
  doc.text('Summary', 14, 56);

  const netFlow = stats.totalIncome + stats.totalRefunds - stats.totalSpent;
  const refundCount = transactions.filter((t) => t.type === 'refund').length;

  const summaryData = [
    ['Total Spent', fmt(stats.totalSpent)],
    ['Total Income', fmt(stats.totalIncome)],
    ['Refunds / Credits', `${fmt(stats.totalRefunds)} (${refundCount} transaction${refundCount !== 1 ? 's' : ''})`],
    [netFlow >= 0 ? 'Net Surplus' : 'Net Loss', (netFlow < 0 ? '-' : '') + fmt(netFlow)],
    ['Avg Daily Spend', fmt(stats.avgDaily)],
    ['Top Category', stats.topCategory],
    ['Total Transactions', transactions.length.toString()],
  ];

  autoTable(doc, {
    startY: 60,
    head: [['Metric', 'Value']],
    body: summaryData,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fontStyle: 'bold', fillColor: [245, 245, 245], textColor: [0, 0, 0] },
    columnStyles: { 0: { fontStyle: 'bold' } },
  });

  // Category Breakdown
  const afterSummary = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 12;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Spending by Category', 14, afterSummary);

  autoTable(doc, {
    startY: afterSummary + 4,
    head: [['Category', 'Amount', '% of Total', 'Transactions']],
    body: categoryBreakdown.map((c) => [c.category, fmt(c.total), `${c.percentage}%`, c.count.toString()]),
    theme: 'striped',
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fontStyle: 'bold', fillColor: [99, 102, 241], textColor: [255, 255, 255] },
    columnStyles: {
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'right' },
    },
  });

  // Transaction Detail
  doc.addPage();
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Transaction Detail', 14, 22);

  const sortedTxns = [...transactions].sort((a, b) => a.date.localeCompare(b.date));

  autoTable(doc, {
    startY: 28,
    head: [['Date', 'Description', 'Category', 'Type', 'Amount']],
    body: sortedTxns.map((t) => [
      t.date,
      t.description.slice(0, 35),
      t.categoryOverride || t.category,
      t.type === 'expense' ? '' : t.type === 'income' ? 'Income' : 'Refund',
      (t.amount < 0 ? '-' : '+') + fmt(t.amount),
    ]),
    theme: 'striped',
    styles: { fontSize: 8, cellPadding: 2.5 },
    headStyles: { fontStyle: 'bold', fillColor: [99, 102, 241], textColor: [255, 255, 255] },
    columnStyles: {
      4: { halign: 'right' },
    },
  });

  // Footer on all pages
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Clean-Slate Budget Report | Page ${i} of ${pageCount} | Generated client-side - no data was transmitted`,
      14,
      doc.internal.pageSize.height - 10
    );
  }

  doc.save('clean-slate-budget-report.pdf');
}
