import type { TransactionType } from '../types';

const CATEGORY_RULES: [string, RegExp][] = [
  ['Housing', /rent|mortgage|property|hoa|landlord|apartment|housing/i],
  ['Utilities', /electric|water|sewer|internet|wifi|phone|mobile|cable|utility|utilities|power|energy/i],
  ['Groceries', /grocery|groceries|supermarket|walmart|costco|target|aldi|kroger|safeway|whole\s*foods|trader\s*joe|publix|food.*mart/i],
  ['Dining', /restaurant|cafe|coffee|starbucks|mcdonald|burger|pizza|doordash|uber\s*eats|grubhub|chipotle|wendy|taco|dining|dine/i],
  ['Transportation', /gas\s*station|fuel|shell|chevron|bp|exxon|uber(?!\s*eats)|lyft|taxi|parking|toll|transit|metro|bus\b|train|auto/i],
  ['Shopping', /amazon|ebay|etsy|shop|store|mall|retail|clothing|apparel|shoes|fashion|best\s*buy|apple\.com/i],
  ['Healthcare', /pharmacy|cvs|walgreens|doctor|hospital|medical|health|dental|vision|clinic|insurance.*health/i],
  ['Entertainment', /netflix|hulu|spotify|disney|movie|cinema|theater|concert|gaming|steam|playstation|xbox|entertainment|youtube.*premium/i],
  ['Subscriptions', /subscription|membership|monthly|annual.*plan|premium|patreon|substack/i],
  ['Insurance', /insurance|geico|allstate|progressive|state\s*farm|coverage|premium.*(?:auto|life|home)/i],
  ['Education', /school|university|college|tuition|student|course|udemy|coursera|book|textbook|education/i],
  ['Personal Care', /salon|barber|spa|beauty|cosmetic|gym|fitness|yoga|personal\s*care/i],
  ['Travel', /hotel|airbnb|flight|airline|travel|vacation|booking|expedia|resort/i],
  ['Transfers', /transfer|zelle|venmo|paypal|cash\s*app|wire|ach/i],
  ['Income', /payroll|salary|deposit|direct\s*dep|income|wage|dividend/i],
  ['Fees', /fee|charge|overdraft|atm|penalty|interest\s*charge|late\s*fee/i],
];

// Keywords that indicate a refund/credit rather than true income
const REFUND_KEYWORDS = /refund|return|credit|reversal|chargeback|cashback|rebate|reimbursement|adjustment/i;

export function categorize(description: string): string {
  for (const [category, pattern] of CATEGORY_RULES) {
    if (pattern.test(description)) {
      return category;
    }
  }
  return 'Other';
}

/**
 * Determines if a transaction is an expense, true income, or a refund/credit.
 * This distinction is critical for accurate financial reporting.
 */
export function classifyType(description: string, amount: number, category: string): TransactionType {
  if (amount < 0) return 'expense';

  // Positive amounts: distinguish real income from refunds
  if (REFUND_KEYWORDS.test(description)) return 'refund';

  // If categorized as Income (payroll, salary, etc.) → true income
  if (category === 'Income') return 'income';

  // Positive amount but doesn't match income keywords — likely a refund/credit
  // (e.g., a $2 coffee refund from Starbucks)
  return 'refund';
}

const DATE_KEYWORDS = ['date', 'trans date', 'transaction date', 'posted', 'posting date', 'post date', 'time', 'timestamp'];
const AMOUNT_KEYWORDS = ['amount', 'debit', 'credit', 'total', 'sum', 'value', 'price', 'cost', 'charge', 'payment'];
const DESC_KEYWORDS = ['description', 'desc', 'memo', 'merchant', 'name', 'payee', 'vendor', 'narrative', 'details', 'transaction'];

function scoreColumn(header: string, keywords: string[]): number {
  const lower = header.toLowerCase().trim();
  for (const kw of keywords) {
    if (lower === kw) return 10;
    if (lower.includes(kw)) return 5;
  }
  return 0;
}

export function detectColumns(headers: string[]): { date: string; amount: string; description: string } | null {
  let bestDate = { header: '', score: 0 };
  let bestAmount = { header: '', score: 0 };
  let bestDesc = { header: '', score: 0 };

  for (const h of headers) {
    const ds = scoreColumn(h, DATE_KEYWORDS);
    const as = scoreColumn(h, AMOUNT_KEYWORDS);
    const descs = scoreColumn(h, DESC_KEYWORDS);

    if (ds > bestDate.score) bestDate = { header: h, score: ds };
    if (as > bestAmount.score) bestAmount = { header: h, score: as };
    if (descs > bestDesc.score) bestDesc = { header: h, score: descs };
  }

  if (!bestDate.header || !bestAmount.header || !bestDesc.header) return null;

  return {
    date: bestDate.header,
    amount: bestAmount.header,
    description: bestDesc.header,
  };
}

export function parseAmount(value: string): number {
  if (!value) return 0;
  const cleaned = value.replace(/[$,\s]/g, '').replace(/\((.+)\)/, '-$1');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

export function parseDate(value: string): string {
  if (!value) return '';
  // Try ISO format first
  const isoMatch = value.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2].padStart(2, '0')}-${isoMatch[3].padStart(2, '0')}`;

  // Try MM/DD/YYYY or M/D/YYYY
  const usMatch = value.match(/(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{2,4})/);
  if (usMatch) {
    const year = usMatch[3].length === 2 ? `20${usMatch[3]}` : usMatch[3];
    return `${year}-${usMatch[1].padStart(2, '0')}-${usMatch[2].padStart(2, '0')}`;
  }

  return value;
}
