import { LegalPage } from './LegalPage';

export function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="January 29, 2025">
      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Our Zero-Knowledge Guarantee
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate is built on a foundation of data minimization. Your financial data <strong>never leaves your browser</strong>.
          We physically cannot see, access, store, or transmit your bank statement data because our architecture has no server-side
          data storage. All CSV parsing, categorization, and visualization happens entirely on your device using client-side JavaScript.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          What We Do Not Collect
        </h2>
        <ul className="list-disc pl-6 space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
          <li>Bank statement data or transaction details</li>
          <li>Financial account information</li>
          <li>Uploaded CSV file contents</li>
          <li>Spending categories or analysis results</li>
          <li>Generated PDF reports</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Third-Party Payment Processing (Stripe)
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          To process the one-time payment, we use <strong>Stripe</strong> as our payment processor. When you make a purchase,
          Stripe collects and processes the following information directly:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          <li>Email address</li>
          <li>Name (as provided for payment)</li>
          <li>Payment card information</li>
          <li>Billing address (if required)</li>
        </ul>
        <p className="mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          This data is collected and managed solely by Stripe in accordance with their{' '}
          <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--color-primary)' }}>
            Privacy Policy
          </a>. Clean-Slate does not have access to your full payment card details.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Cookies
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate itself does not set any cookies. However, Stripe may set functional cookies
          (such as <code>__stripe_mid</code> and <code>__stripe_sid</code>) for fraud prevention and session management.
          See our <strong>Cookie Policy</strong> for more details.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Your Rights (GDPR / CCPA)
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Under the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you have the right to:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>Access:</strong> Request a copy of any personal data we hold. Since we operate on a zero-knowledge basis, we hold no financial data.</li>
          <li><strong>Deletion:</strong> Request deletion of personal data. Your financial data is never stored. For Stripe payment records, contact Stripe directly.</li>
          <li><strong>Portability:</strong> Your data remains on your device at all times and is yours to manage.</li>
          <li><strong>Opt-Out:</strong> We do not sell personal information. There is nothing to opt out of.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Contact
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          For any privacy-related questions, contact us at{' '}
          <a href="mailto:privacy@cleanslate.app" className="underline" style={{ color: 'var(--color-primary)' }}>
            privacy@cleanslate.app
          </a>.
        </p>
      </section>
    </LegalPage>
  );
}
