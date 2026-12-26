import { useState } from 'react'
import { FiCheck, FiPlus } from 'react-icons/fi'
import {
  projects,
  sampleAirReadings,
  sampleInvoiceRows,
  schedulerCrops,
} from '../data/portfolio'
import { AnimatedListItem } from './magicui/AnimatedList'
import { BlurFade } from './magicui/BlurFade'
import { BorderBeam } from './magicui/BorderBeam'
import { MagicCard } from './magicui/MagicCard'

const airQuality = projects.find((p) => p.id === 'air-quality')
const scheduler = projects.find((p) => p.id === 'ai-scheduler')
const invoicing = projects.find((p) => p.id === 'invoicing')
const analytics = projects.find((p) => p.id === 'employee-analytics')

const stageClass = {
  Paid: 'stage-paid',
  Overdue: 'stage-overdue',
  Sent: 'stage-sent',
  Draft: 'stage-draft',
}

function InquiryToggle({ id, shortlistIds, onToggleShortlist }) {
  const selected = shortlistIds.includes(id)
  return (
    <button
      type="button"
      className="select-btn"
      aria-pressed={selected}
      onClick={() => onToggleShortlist(id)}
    >
      {selected ? <FiCheck aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
      <span>{selected ? 'Added' : 'Add to inquiry'}</span>
    </button>
  )
}

export default function ProjectsBento({ shortlistIds, onToggleShortlist }) {
  const [airId, setAirId] = useState(sampleAirReadings[0].id)
  const [cropId, setCropId] = useState('dispatch')

  const airSample = sampleAirReadings.find((s) => s.id === airId) ?? sampleAirReadings[0]
  const activeCrop = schedulerCrops.find((c) => c.id === cropId) ?? schedulerCrops[0]

  return (
    <section id="projects" className="bento-section" aria-labelledby="projects-heading">
      <div className="bento-shell">
        <div className="section-head">
          <div>
            <h2 id="projects-heading">Selected projects</h2>
          </div>
          <p>
            Four documented builds across IoT, SaaS, payments, and analytics. Sample data inside previews is labeled clearly.
          </p>
        </div>

        <div className="projects-bento-grid">
          {/* Tile 1: Flagship Air Quality IoT & ML (7 cols) */}
          <BlurFade className="span-7" inView duration={0.4} offset={10}>
            <MagicCard
              surfaceColor="var(--surface)"
              borderColor="var(--line)"
              gradientFrom="#10b981"
              gradientTo="#86efac"
              gradientColor="#22c55e"
              gradientOpacity={0.09}
            >
              <article className="proj-card-inner">
                <BorderBeam size={130} duration={11} borderWidth={1.5} colorFrom="#10b981" colorTo="#86efac" />

                <div className="proj-top">
                  <div>
                    <p className="proj-meta">
                      {airQuality.kind} · {airQuality.team} · {airQuality.source}
                    </p>
                    <h3>{airQuality.title}</h3>
                  </div>
                  <InquiryToggle
                    id={airQuality.id}
                    shortlistIds={shortlistIds}
                    onToggleShortlist={onToggleShortlist}
                  />
                </div>

                <p className="proj-desc">{airQuality.summary}</p>

                <ol className="aq-pipeline" aria-label="Air quality data pipeline">
                  {airQuality.pipeline.map((step, i) => (
                    <li
                      key={step.stage}
                      className={`aq-step ${i === 3 ? 'is-final' : ''}`}
                    >
                      <strong>{step.stage}</strong>
                      <span>{step.detail}</span>
                    </li>
                  ))}
                </ol>

                <div className="seg-group" role="group" aria-label="Choose a sample air reading">
                  {sampleAirReadings.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      className="seg-btn"
                      aria-pressed={sample.id === airSample.id}
                      onClick={() => setAirId(sample.id)}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>

                <div className={`aq-sample-box tone-${airSample.tone}`} aria-live="polite">
                  <div className="aq-sample-head">
                    <strong>{airSample.label} (illustrative)</strong>
                    <span className={`aq-badge tone-${airSample.tone}`}>
                      Output: {airSample.category}
                    </span>
                  </div>
                  <p className="aq-sample-readings">
                    MQ135: {airSample.mq135} · MQ7: {airSample.mq7} · DHT11: {airSample.dht11}
                  </p>
                  <p className="aq-sample-outcome">{airSample.outcome}</p>
                </div>

                <div className="proj-foot">
                  <ul className="bento-tag-list" aria-label="Technologies used">
                    {airQuality.tech.map((t) => (
                      <li key={t} className="bento-tag">{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Tile 2: Dark SaaS Scheduler tile (5 cols) */}
          <BlurFade className="span-5" inView delay={0.08} duration={0.4} offset={10}>
            <MagicCard
              className="bento-card-dark"
              surfaceColor="var(--dark-card)"
              borderColor="rgba(148, 163, 184, 0.22)"
              gradientFrom="#22c55e"
              gradientTo="#86efac"
              gradientColor="#22c55e"
              gradientOpacity={0.12}
              style={{ padding: 0 }}
            >
              <article className="proj-card-inner">
                <div className="proj-top">
                  <div>
                    <p className="proj-meta">
                      {scheduler.kind} · {scheduler.team}
                    </p>
                    <h3>{scheduler.title}</h3>
                  </div>
                  <InquiryToggle
                    id={scheduler.id}
                    shortlistIds={shortlistIds}
                    onToggleShortlist={onToggleShortlist}
                  />
                </div>

                <p className="proj-desc">{scheduler.summary}</p>

                <div className="seg-group" role="group" aria-label="Choose scheduler architecture view">
                  {schedulerCrops.map((crop) => (
                    <button
                      key={crop.id}
                      type="button"
                      className="seg-btn"
                      aria-pressed={crop.id === activeCrop.id}
                      onClick={() => setCropId(crop.id)}
                    >
                      {crop.label}
                    </button>
                  ))}
                </div>

                <div key={activeCrop.id} className="queue-list" aria-live="polite">
                  {activeCrop.nodes.map((node, i) => (
                    <AnimatedListItem
                      key={node.id}
                      index={i}
                      className={`queue-node ${activeCrop.id === 'dispatch' || i === 3 ? 'is-accent' : ''}`}
                    >
                      <strong>{node.title}</strong>
                      <p>{node.detail}</p>
                    </AnimatedListItem>
                  ))}
                </div>

                <p className="proj-caption">{activeCrop.caption}</p>

                <div className="proj-foot">
                  <ul className="bento-tag-list" aria-label="Technologies used">
                    {scheduler.tech.map((t) => (
                      <li key={t} className="bento-tag">{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Tile 3: Automated Invoicing & Payment Ledger (7 cols) */}
          <BlurFade className="span-7" inView duration={0.4} offset={10}>
            <MagicCard
              surfaceColor="var(--surface)"
              borderColor="var(--line)"
              gradientFrom="#10b981"
              gradientTo="#86efac"
              gradientColor="#22c55e"
              gradientOpacity={0.09}
            >
              <article className="proj-card-inner">
                <div className="proj-top">
                  <div>
                    <p className="proj-meta">
                      {invoicing.kind} · {invoicing.team}
                    </p>
                    <h3>{invoicing.title}</h3>
                  </div>
                  <InquiryToggle
                    id={invoicing.id}
                    shortlistIds={shortlistIds}
                    onToggleShortlist={onToggleShortlist}
                  />
                </div>

                <p className="proj-desc">{invoicing.summary}</p>

                <div className="mini-ledger-wrap">
                  <div className="mini-ledger-head">
                    <strong>Payment lifecycle ledger</strong>
                    <span>Sample layout — fictional client entries</span>
                  </div>
                  <table className="mini-ledger">
                    <thead>
                      <tr>
                        <th scope="col">Invoice</th>
                        <th scope="col">Client</th>
                        <th scope="col">Status</th>
                        <th scope="col">Backend step</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleInvoiceRows.map((row) => (
                        <tr key={row.invoice}>
                          <td data-label="Invoice"><strong>{row.invoice}</strong></td>
                          <td data-label="Client">{row.client}</td>
                          <td data-label="Status">
                            <span className={`ledger-pill ${stageClass[row.stage]}`}>
                              {row.stage}
                            </span>
                          </td>
                          <td data-label="Backend step">{row.mechanism}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="proj-foot">
                  <ul className="bento-tag-list" aria-label="Technologies used">
                    {invoicing.tech.map((t) => (
                      <li key={t} className="bento-tag">{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Tile 4: RECCSAR Internship Analytics (5 cols) */}
          <BlurFade className="span-5" inView delay={0.08} duration={0.4} offset={10}>
            <MagicCard
              surfaceColor="var(--surface)"
              borderColor="var(--line)"
              gradientFrom="#10b981"
              gradientTo="#86efac"
              gradientColor="#22c55e"
              gradientOpacity={0.09}
            >
              <article className="proj-card-inner">
                <div className="proj-top">
                  <div>
                    <p className="proj-meta">
                      {analytics.kind} · {analytics.year}
                    </p>
                    <h3>{analytics.title}</h3>
                  </div>
                  <InquiryToggle
                    id={analytics.id}
                    shortlistIds={shortlistIds}
                    onToggleShortlist={onToggleShortlist}
                  />
                </div>

                <p className="proj-desc">{analytics.summary}</p>

                <ul className="proj-bullets">
                  {analytics.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <p className="proj-meta" style={{ marginTop: 'auto' }}>
                  Host: {analytics.source}
                </p>

                <div className="proj-foot">
                  <ul className="bento-tag-list" aria-label="Technologies used">
                    {analytics.tech.map((t) => (
                      <li key={t} className="bento-tag">{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </MagicCard>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
