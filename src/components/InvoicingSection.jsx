import { sampleInvoiceRows } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'

const stageClass = {
  Paid: 'stage-paid',
  Overdue: 'stage-overdue',
  Sent: 'stage-sent',
  Draft: 'stage-draft',
}

export default function InvoicingSection() {
  return (
    <section id="invoicing" className="piece-5" aria-labelledby="invoicing-heading">
      <BlurFade className="work" inView offset={12} duration={0.48}>
      <div className="ledger-wrap">
        <div className="ledger-head">
          <strong>Payment lifecycle ledger</strong>
          <span>Sample layout — fictional client entries</span>
        </div>
        <table className="ledger-table">
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Client</th>
              <th scope="col">Status</th>
              <th scope="col">Backend step</th>
              <th scope="col">Document</th>
            </tr>
          </thead>
          <tbody>
            {sampleInvoiceRows.map((row) => (
              <tr key={row.invoice}>
                <td data-label="Invoice"><strong>{row.invoice}</strong></td>
                <td data-label="Client">{row.client}</td>
                <td data-label="Status">
                  <span className={`ledger-stage ${stageClass[row.stage]}`}>
                    {row.stage}
                  </span>
                </td>
                <td data-label="Backend step">{row.mechanism}</td>
                <td data-label="Document">{row.pdf}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </BlurFade>

      <BlurFade className="heading piece-5-aside" inView delay={0.08} offset={12} duration={0.48}>
        <h2 id="invoicing-heading" className="heading">
          Automated invoicing and reconciliation
        </h2>
        <p className="context">
          Built with React, Django REST, MySQL, and Python. Payment webhooks from Razorpay or Stripe update paid statuses automatically while scheduled jobs handle overdue email reminders.
        </p>
        <p className="sample-note">
          Server-side PDF generation keeps issued invoices consistent across client records.
        </p>
      </BlurFade>
    </section>
  )
}
