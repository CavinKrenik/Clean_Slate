import { LegalPage } from './LegalPage';

export function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="January 29, 2025">
      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          1. Acceptance of Terms
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          By accessing or using Clean-Slate ("the Service"), you agree to be bound by these Terms of Service.
          If you do not agree to these terms, do not use the Service.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          2. Description of Service
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate is a client-side web application that parses bank statement CSV files and generates
          visual spending breakdowns. All data processing occurs locally in your web browser. No financial
          data is transmitted to or stored on our servers.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          3. "As-Is" Provision
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The Service is provided <strong>"as is"</strong> and <strong>"as available"</strong> without warranties of any kind,
          either express or implied, including but not limited to implied warranties of merchantability, fitness for a
          particular purpose, and non-infringement. Clean-Slate does not warrant that:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          <li>The CSV parsing logic will accurately interpret all bank statement formats</li>
          <li>Spending categories will be assigned with complete accuracy</li>
          <li>The Service will be uninterrupted or error-free</li>
          <li>Results generated will be suitable for any specific financial purpose</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          4. Limitation of Liability
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          In no event shall Clean-Slate, its creators, or affiliates be liable for any indirect, incidental, special,
          consequential, or punitive damages arising out of or related to your use of the Service. Our total aggregate
          liability shall not exceed the amount you paid to access the Service (USD $5.00).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          5. Prohibited Use
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          You agree not to use the Service for:
        </p>
        <ul className="list-disc pl-6 space-y-1 mt-2" style={{ color: 'var(--color-text-secondary)' }}>
          <li>Any illegal financial activities, including money laundering or fraud</li>
          <li>Attempting to reverse-engineer, decompile, or disassemble the software</li>
          <li>Attempting to circumvent or disrupt payment verification mechanisms</li>
          <li>Reselling, redistributing, or commercially exploiting the Service without authorization</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          6. Payment
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate operates on a one-time payment model. Payment is processed securely through Stripe.
          By completing a purchase, you agree to Stripe's{' '}
          <a href="https://stripe.com/legal" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--color-primary)' }}>
            Terms of Service
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          7. Modifications
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          We reserve the right to modify these Terms at any time. Continued use of the Service after changes
          constitutes acceptance of the revised terms. We encourage you to review this page periodically.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          8. Governing Law
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          These Terms shall be governed by and construed in accordance with the laws of the United States,
          without regard to its conflict of law provisions.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Contact
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          For questions about these Terms, contact us at{' '}
          <a href="mailto:legal@cleanslate.app" className="underline" style={{ color: 'var(--color-primary)' }}>
            legal@cleanslate.app
          </a>.
        </p>
      </section>
    </LegalPage>
  );
}
