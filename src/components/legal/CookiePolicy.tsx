import { LegalPage } from './LegalPage';

export function CookiePolicy() {
  return (
    <LegalPage title="Cookie Policy" lastUpdated="January 29, 2025">
      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Our Use of Cookies
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate itself does not set, read, or rely on any cookies. We do not use analytics cookies,
          advertising cookies, or tracking pixels of any kind.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Third-Party Cookies (Stripe)
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Our payment processor, <strong>Stripe</strong>, may set functional cookies when the payment flow is initiated.
          These cookies are essential for secure payment processing and fraud prevention:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <th className="text-left py-2 pr-4 font-semibold" style={{ color: 'var(--color-text)' }}>Cookie</th>
                <th className="text-left py-2 pr-4 font-semibold" style={{ color: 'var(--color-text)' }}>Purpose</th>
                <th className="text-left py-2 font-semibold" style={{ color: 'var(--color-text)' }}>Type</th>
              </tr>
            </thead>
            <tbody style={{ color: 'var(--color-text-secondary)' }}>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td className="py-2 pr-4"><code>__stripe_mid</code></td>
                <td className="py-2 pr-4">Fraud detection &mdash; unique device identifier</td>
                <td className="py-2">Functional / Essential</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td className="py-2 pr-4"><code>__stripe_sid</code></td>
                <td className="py-2 pr-4">Session tracking for payment flow</td>
                <td className="py-2">Functional / Essential</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3" style={{ color: 'var(--color-text-secondary)' }}>
          These cookies are classified as <strong>essential/functional</strong> because they are necessary for
          the secure processing of your payment and cannot be disabled without breaking the checkout experience.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Local Storage
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate uses your browser's <code>sessionStorage</code> to temporarily remember your payment status
          within the current browser tab. This data is automatically cleared when the tab is closed and is never
          transmitted to any server.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          GDPR / EU Consent
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          If you are located in the European Union or European Economic Area, Stripe's functional cookies may
          require your prior consent under the ePrivacy Directive. These cookies are activated only when you
          initiate the payment process.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          CCPA / "Do Not Sell"
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Clean-Slate does not sell personal information. We do not engage in data brokering, targeted advertising,
          or cross-site tracking. If you are a California resident, you may exercise your rights under the CCPA by
          contacting us at{' '}
          <a href="mailto:privacy@cleanslate.app" className="underline" style={{ color: 'var(--color-primary)' }}>
            privacy@cleanslate.app
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
          Managing Cookies
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          You can manage or delete cookies through your browser settings. Please note that blocking Stripe's
          functional cookies may prevent you from completing the payment process. For instructions on managing
          cookies, consult your browser's help documentation.
        </p>
      </section>
    </LegalPage>
  );
}
