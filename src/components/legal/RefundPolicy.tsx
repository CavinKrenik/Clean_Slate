import { LegalPage } from './LegalPage';

export function RefundPolicy() {
  return (
    <LegalPage title="Refund Policy" lastUpdated="January 29, 2025">
      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          One-Time Digital Purchase
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate is a one-time digital product. Your payment of $5.00 grants you immediate access to
          the full spending analysis and PDF export features for your uploaded bank statement.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Final Sale
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Due to the nature of instant digital delivery, all sales are considered <strong>final</strong> once
          the analysis dashboard is displayed or the PDF download is initiated. We cannot "take back" a visualization
          that has already been rendered in your browser.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Technical Failure Exception
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          We will issue a full refund if you can demonstrate that:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          <li>Payment was successfully processed (confirmed by Stripe receipt)</li>
          <li>The application failed to render the analysis dashboard or generate the PDF due to a system error on our end</li>
          <li>The issue was not caused by a malformed CSV file, unsupported browser, or user error</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          How to Request a Refund
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          To request a refund under the technical failure exception, email us at{' '}
          <a href="mailto:support@cleanslate.app" className="underline" style={{ color: 'var(--color-primary)' }}>
            support@cleanslate.app
          </a>{' '}
          with:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          <li>Your Stripe payment receipt or confirmation email</li>
          <li>A description of the issue encountered</li>
          <li>Screenshots of any error messages (if available)</li>
        </ul>
        <p className="mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          We aim to respond to all refund requests within 3 business days.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Chargebacks
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          We encourage you to contact us directly before initiating a chargeback with your bank or card issuer.
          We are committed to resolving disputes fairly and promptly.
        </p>
      </section>
    </LegalPage>
  );
}
