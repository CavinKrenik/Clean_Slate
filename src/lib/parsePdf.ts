import type { Transaction } from '../types';
import { categorize, classifyType } from './categorize';

/**
 * Extract all text content from a PDF file.
 * Dynamically imports pdfjs-dist so it's only loaded when a user drops a PDF.
 */
async function extractTextFromPdf(file: File): Promise<string[]> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pages: string[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
    pages.push(text);
  }

  return pages;
}

// Common date patterns found in bank statements
const DATE_PATTERNS = [
  // MM/DD/YYYY or MM/DD/YY
  /(\d{1,2}\/\d{1,2}\/\d{2,4})/,
  // MM-DD-YYYY or MM-DD-YY
  /(\d{1,2}-\d{1,2}-\d{2,4})/,
  // YYYY-MM-DD (ISO)
  /(\d{4}-\d{1,2}-\d{1,2})/,
  // Mon DD, YYYY (e.g., Jan 15, 2025)
  /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2},?\s*\d{4})/i,
];

// Amount patterns: $1,234.56 or -$1,234.56 or (1,234.56) or 1234.56
const AMOUNT_PATTERN = /[-−]?\$?\s?[\d,]+\.\d{2}/g;

/**
 * Parse a date string from various bank statement formats into YYYY-MM-DD.
 */
function parseBankDate(dateStr: string): string {
  // ISO: YYYY-MM-DD
  const isoMatch = dateStr.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2].padStart(2, '0')}-${isoMatch[3].padStart(2, '0')}`;
  }

  // US: MM/DD/YYYY or MM-DD-YYYY
  const usMatch = dateStr.match(/^(\d{1,2})[/\-](\d{1,2})[/\-](\d{2,4})/);
  if (usMatch) {
    const year = usMatch[3].length === 2 ? `20${usMatch[3]}` : usMatch[3];
    return `${year}-${usMatch[1].padStart(2, '0')}-${usMatch[2].padStart(2, '0')}`;
  }

  // Named month: Jan 15, 2025
  const monthNames: Record<string, string> = {
    jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
    jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
  };
  const namedMatch = dateStr.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\s*(\d{1,2}),?\s*(\d{4})/i);
  if (namedMatch) {
    const m = monthNames[namedMatch[1].toLowerCase()];
    return `${namedMatch[3]}-${m}-${namedMatch[2].padStart(2, '0')}`;
  }

  return '';
}

/**
 * Parse an amount string into a number.
 */
function parseAmountStr(str: string): number {
  let cleaned = str.replace(/[$,\s]/g, '');
  cleaned = cleaned.replace(/−/g, '-');
  cleaned = cleaned.replace(/\((.+)\)/, '-$1');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

interface ParsedRow {
  date: string;
  description: string;
  amount: number;
}

/**
 * Extract transaction rows from raw PDF text using heuristics.
 */
function extractTransactionRows(fullText: string): ParsedRow[] {
  const rows: ParsedRow[] = [];

  const combinedDateRegex = new RegExp(
    DATE_PATTERNS.map((p) => p.source).join('|'),
    'gi'
  );

  const dateMatches: { date: string; index: number }[] = [];
  let match;
  while ((match = combinedDateRegex.exec(fullText)) !== null) {
    const parsed = parseBankDate(match[0]);
    if (parsed) {
      dateMatches.push({ date: parsed, index: match.index });
    }
  }

  for (let i = 0; i < dateMatches.length; i++) {
    const start = dateMatches[i].index;
    const end = i + 1 < dateMatches.length ? dateMatches[i + 1].index : Math.min(start + 300, fullText.length);
    const segment = fullText.slice(start, end).trim();

    const amounts = segment.match(AMOUNT_PATTERN);
    if (!amounts || amounts.length === 0) continue;

    const amountStr = amounts[amounts.length - 1];
    const amount = parseAmountStr(amountStr);
    if (amount === 0) continue;

    const dateStr = segment.match(combinedDateRegex)?.[0] || '';
    let description = segment
      .slice(dateStr.length, segment.lastIndexOf(amountStr))
      .trim();

    description = description.replace(/\s+/g, ' ').replace(/^[^a-zA-Z0-9]+/, '').replace(/[^a-zA-Z0-9]+$/, '');

    if (!description) {
      description = 'Unknown Transaction';
    }

    const lowerDesc = description.toLowerCase();
    if (
      lowerDesc.includes('beginning balance') ||
      lowerDesc.includes('ending balance') ||
      lowerDesc.includes('opening balance') ||
      lowerDesc.includes('closing balance') ||
      lowerDesc.includes('total') ||
      lowerDesc.includes('page') ||
      lowerDesc.includes('statement period')
    ) {
      continue;
    }

    rows.push({
      date: dateMatches[i].date,
      description: description.slice(0, 100),
      amount,
    });
  }

  return rows;
}

/**
 * Parse a PDF file into Clean-Slate transactions.
 */
export async function parsePdfToTransactions(file: File): Promise<Transaction[]> {
  const pages = await extractTextFromPdf(file);
  const fullText = pages.join(' ');

  const rows = extractTransactionRows(fullText);

  if (rows.length === 0) {
    throw new Error(
      'Could not extract transactions from this PDF. The file may not be a bank statement, or the format is not recognized. Try exporting your statement as CSV instead.'
    );
  }

  return rows.map((row, i) => {
    const category = categorize(row.description);
    return {
      id: `pdf-txn-${i}`,
      date: row.date,
      description: row.description,
      amount: row.amount,
      category,
      type: classifyType(row.description, row.amount, category),
      rawRow: { Date: row.date, Description: row.description, Amount: row.amount.toString() },
    };
  });
}
