import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import { useStore } from '../store';
import { detectColumns, categorize, classifyType, parseAmount, parseDate } from '../lib/categorize';
import { parsePdfToTransactions } from '../lib/parsePdf';
import type { Transaction } from '../types';

export function UploadZone() {
  const { setTransactions, setColumnMapping, setFileName, setView, isPaid } = useStore();
  const [error, setError] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);
  const [parsingStatus, setParsingStatus] = useState('');

  const processCSV = useCallback(
    (file: File) => {
      setError(null);
      setParsing(true);
      setParsingStatus('Parsing CSV...');

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const data = results.data as Record<string, string>[];
          if (data.length === 0) {
            setError('The CSV file appears to be empty.');
            setParsing(false);
            return;
          }

          const headers = Object.keys(data[0]);
          const mapping = detectColumns(headers);

          if (!mapping) {
            setError(
              'Could not detect Date, Amount, and Description columns. Please ensure your CSV has headers containing these keywords.'
            );
            setParsing(false);
            return;
          }

          const transactions: Transaction[] = data
            .map((row, i) => {
              const amount = parseAmount(row[mapping.amount]);
              const date = parseDate(row[mapping.date]);
              const description = row[mapping.description] || '';
              const category = categorize(description);
              return {
                id: `txn-${i}`,
                date,
                description,
                amount,
                category,
                type: classifyType(description, amount, category),
                rawRow: row,
              };
            })
            .filter((t) => t.date && t.amount !== 0);

          if (transactions.length === 0) {
            setError('No valid transactions found. Check that your Date and Amount columns contain data.');
            setParsing(false);
            return;
          }

          setColumnMapping(mapping);
          setTransactions(transactions);
          setFileName(file.name);
          setView(isPaid ? 'dashboard' : 'paywall');
          setParsing(false);
        },
        error: (err) => {
          setError(`Parse error: ${err.message}`);
          setParsing(false);
        },
      });
    },
    [setTransactions, setColumnMapping, setFileName, setView, isPaid]
  );

  const processPDF = useCallback(
    async (file: File) => {
      setError(null);
      setParsing(true);
      setParsingStatus('Extracting text from PDF...');

      try {
        const transactions = await parsePdfToTransactions(file);

        setParsingStatus(`Found ${transactions.length} transactions. Loading...`);

        setColumnMapping({ date: 'Date', amount: 'Amount', description: 'Description' });
        setTransactions(transactions);
        setFileName(file.name);
        setView(isPaid ? 'dashboard' : 'paywall');
        setParsing(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to parse PDF file.');
        setParsing(false);
      }
    },
    [setTransactions, setColumnMapping, setFileName, setView, isPaid]
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        const ext = file.name.toLowerCase().split('.').pop();

        if (ext === 'pdf') {
          processPDF(file);
        } else {
          processCSV(file);
        }
      }
    },
    [processCSV, processPDF]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div className="flex flex-col">
      {/* ─── Hero Section ─── */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center px-4">
        <div className="max-w-2xl w-full text-center animate-fade-in">
          <div className="mb-4">
            <img src="/logo.png" alt="Clean-Slate" className="h-44 sm:h-52 object-contain mx-auto mb-2" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>
              See where your money goes
            </h2>
            <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
              Drop your bank statement. Instant breakdown. Nothing leaves your browser.
            </p>
          </div>

          <div
            {...getRootProps()}
            className="relative border-2 border-dashed rounded-2xl p-12 cursor-pointer transition-all duration-200"
            style={{
              borderColor: isDragActive ? 'var(--color-primary)' : 'var(--color-border)',
              backgroundColor: isDragActive ? 'color-mix(in srgb, var(--color-primary) 5%, transparent)' : 'var(--color-surface)',
            }}
          >
            <input {...getInputProps()} />

            {parsing ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-3 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }} />
                <p style={{ color: 'var(--color-text-secondary)' }}>{parsingStatus || 'Analyzing transactions...'}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: 'var(--color-surface-alt)' }}
                >
                  {isDragActive ? '\u2193' : '\u21EA'}
                </div>
                <p className="font-medium text-lg" style={{ color: 'var(--color-text)' }}>
                  {isDragActive ? 'Drop it here' : 'Drop your CSV or PDF file here'}
                </p>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  or click to browse. Supports <strong>CSV</strong> and <strong>PDF</strong> bank statements.
                </p>
              </div>
            )}
          </div>

          {error && (
            <div
              className="mt-4 p-3 rounded-lg text-sm text-left"
              style={{ backgroundColor: 'color-mix(in srgb, var(--color-danger) 10%, transparent)', color: 'var(--color-danger)' }}
            >
              {error}
            </div>
          )}

          {/* File format info */}
          <div
            className="mt-6 rounded-xl border p-4 text-left text-sm"
            style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-base">&#128196;</span>
                  <span className="font-medium" style={{ color: 'var(--color-text)' }}>CSV Files</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ backgroundColor: 'color-mix(in srgb, var(--color-success) 15%, transparent)', color: 'var(--color-success)' }}>Best</span>
                </div>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Most accurate. Export from your bank's website under "Download Statements" or "Transaction History."
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-base">&#128209;</span>
                  <span className="font-medium" style={{ color: 'var(--color-text)' }}>PDF Statements</span>
                </div>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  We'll extract transactions automatically. Works with most US bank statement formats. Results may vary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How it Works ─── */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: 'var(--color-text)' }}>
            How it Works
          </h3>
          <p className="text-center mb-12" style={{ color: 'var(--color-text-secondary)' }}>
            Three steps. Under 30 seconds. No sign-up required.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center animate-fade-in-up">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                &#127974;
              </div>
              <span
                className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 15%, transparent)', color: 'var(--color-primary)' }}
              >
                Step 1
              </span>
              <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Export</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Download your statement from any bank as a CSV or PDF file.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center animate-fade-in-up-delay-1">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                &#128230;
              </div>
              <span
                className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 15%, transparent)', color: 'var(--color-primary)' }}
              >
                Step 2
              </span>
              <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Drag & Drop</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Drop it onto Clean-Slate. No account, no login, no sign-up needed.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center animate-fade-in-up-delay-2">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                &#128200;
              </div>
              <span
                className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 15%, transparent)', color: 'var(--color-primary)' }}
              >
                Step 3
              </span>
              <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Visualize</h4>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Instantly see spending trends and get an accountant-ready PDF report.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Dashboard Sneak Peek ─── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: 'var(--color-text)' }}>
            Your Spending, Visualized
          </h3>
          <p className="text-center mb-10" style={{ color: 'var(--color-text-secondary)' }}>
            Interactive charts, KPI cards, and a full transaction breakdown &mdash; instantly.
          </p>

          <div className="relative max-w-4xl mx-auto">
            {/* Floating badges */}
            <div className="hidden sm:block absolute -left-4 top-16 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
                style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              >
                &#128200; Spending Over Time
              </span>
            </div>
            <div className="hidden sm:block absolute -right-4 top-8 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
                style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              >
                &#127919; Interactive KPI Cards
              </span>
            </div>
            <div className="hidden sm:block absolute -right-2 bottom-20 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
                style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              >
                &#128269; Searchable Transactions
              </span>
            </div>

            <div className="report-frame mx-auto">
              <img
                src="/example.png"
                alt="Clean-Slate Dashboard Preview"
                className="w-full rounded-xl shadow-2xl"
                style={{ border: '1px solid var(--color-border)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Sample Report Preview ─── */}
      <section id="sample-report" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: 'var(--color-text)' }}>
            Accountant-Ready in Seconds
          </h3>
          <p className="text-center mb-4" style={{ color: 'var(--color-text-secondary)' }}>
            Save 3 hours of manual data entry for your accountant &mdash; just $5.
          </p>

          <div className="relative max-w-3xl mx-auto">
            {/* Floating badges */}
            <div className="hidden sm:block absolute -left-4 top-12 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
                style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              >
                &#128202; Spending by Category
              </span>
            </div>
            <div className="hidden sm:block absolute -right-4 top-32 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
                style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              >
                &#128203; Summary Metrics
              </span>
            </div>
            <div className="hidden sm:block absolute -left-2 bottom-16 z-10">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg"
                style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              >
                &#9989; Professional Format
              </span>
            </div>

            {/* Report image */}
            <div className="report-frame mx-auto">
              <img
                src="/pdf example.png"
                alt="Sample Clean-Slate PDF Budget Report"
                className="w-full rounded-xl shadow-2xl"
                style={{ border: '1px solid var(--color-border)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Before → After ─── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: 'var(--color-text)' }}>
            From Raw Data to Clear Insights
          </h3>
          <p className="text-center mb-12" style={{ color: 'var(--color-text-secondary)' }}>
            Your messy bank export becomes an accountant-ready report in seconds.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            {/* Before: Raw CSV */}
            <div className="relative">
              <span
                className="absolute -top-3 left-4 text-xs font-bold px-3 py-1 rounded-full z-10"
                style={{ backgroundColor: 'var(--color-danger)', color: '#fff' }}
              >
                BEFORE
              </span>
              <div
                className="rounded-xl p-5 overflow-hidden"
                style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
              >
                <pre
                  className="text-xs font-mono leading-relaxed overflow-hidden"
                  style={{ color: 'var(--color-text-secondary)', filter: 'blur(0.5px)', opacity: 0.7 }}
                >
{`Date,Description,Amount
2025-12-27,COFFEE SHOP #4412,-$4.85
2025-12-26,COFFEE SHOP #4412,-$5.20
2025-12-25,GROCERY STORE,-$67.43
2025-12-24,ONLINE SHOPPING,-$129.99
2025-12-23,GAS STATION #891,-$45.12
2025-12-22,FAST FOOD REST.,-$8.76
2025-12-21,ELECTRIC UTILITY,-$142.30
2025-12-20,STREAMING SVC,-$15.99
2025-12-19,PHONE BILL,-$85.00
2025-12-18,GYM MEMBERSHIP,-$29.99
2025-12-17,RENT PAYMENT,-$1,200.00
2025-12-16,INTERNET SVC,-$69.99
...23 more rows`}
                </pre>
              </div>
            </div>

            {/* After: Clean PDF */}
            <div className="relative">
              <span
                className="absolute -top-3 left-4 text-xs font-bold px-3 py-1 rounded-full z-10"
                style={{ backgroundColor: 'var(--color-success)', color: '#fff' }}
              >
                AFTER
              </span>
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: '1px solid var(--color-border)' }}
              >
                <img
                  src="/pdf example.png"
                  alt="Clean-Slate PDF Report"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Zero-Data Privacy Guarantee ─── */}
      <section id="privacy-guarantee" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
            Your Data Never Leaves Your Browser
          </h3>
          <p className="mb-12" style={{ color: 'var(--color-text-secondary)' }}>
            We physically cannot see your bank data. Here's why:
          </p>

          {/* Flow diagram */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12">
            {/* Your CSV */}
            <div
              className="flex flex-col items-center gap-2 px-6 py-5 rounded-2xl"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <span className="text-3xl">&#128196;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Your CSV</span>
            </div>

            <span className="text-2xl hidden sm:block" style={{ color: 'var(--color-primary)' }}>&#10132;</span>
            <span className="text-2xl sm:hidden" style={{ color: 'var(--color-primary)' }}>&#8595;</span>

            {/* Your Browser */}
            <div
              className="flex flex-col items-center gap-2 px-6 py-5 rounded-2xl"
              style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 10%, transparent)', border: '2px solid var(--color-primary)' }}
            >
              <span className="text-3xl">&#128187;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Your Browser</span>
              <span className="text-xs" style={{ color: 'var(--color-primary)' }}>All processing here</span>
            </div>

            <span className="text-2xl hidden sm:block" style={{ color: 'var(--color-primary)' }}>&#10132;</span>
            <span className="text-2xl sm:hidden" style={{ color: 'var(--color-primary)' }}>&#8595;</span>

            {/* Your Eyes Only */}
            <div
              className="flex flex-col items-center gap-2 px-6 py-5 rounded-2xl"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <span className="text-3xl">&#128064;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Your Eyes Only</span>
            </div>
          </div>

          {/* Cloud X-out */}
          <div
            className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl mb-8"
            style={{ backgroundColor: 'color-mix(in srgb, var(--color-danger) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--color-danger) 25%, transparent)' }}
          >
            <div className="relative">
              <span className="text-4xl">&#9729;</span>
              <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold" style={{ color: 'var(--color-danger)' }}>&#10005;</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold" style={{ color: 'var(--color-danger)' }}>Our Servers</p>
              <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Zero data transmitted. Zero stored.</p>
            </div>
          </div>

          <p className="text-lg font-medium max-w-xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
            Your bank data stays in your RAM. Refresh the page and it's gone forever. We never touch it.
          </p>
        </div>
      </section>

      {/* ─── Trust & Security Strip ─── */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div
              className="flex flex-col items-center gap-3 p-5 rounded-2xl text-center"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <span className="text-3xl">&#128274;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>128-bit Browser Processing</span>
            </div>
            <div
              className="flex flex-col items-center gap-3 p-5 rounded-2xl text-center"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <span className="text-3xl">&#127760;&#8288;&#10005;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Zero Cloud Storage</span>
            </div>
            <div
              className="flex flex-col items-center gap-3 p-5 rounded-2xl text-center"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <span className="text-3xl">&#9989;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>GDPR / CCPA Compliant</span>
            </div>
            <div
              className="flex flex-col items-center gap-3 p-5 rounded-2xl text-center"
              style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <span className="text-3xl">&#128179;</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Secured by Stripe</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
