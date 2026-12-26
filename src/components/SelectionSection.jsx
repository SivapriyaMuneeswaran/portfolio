import { useState } from 'react'
import { projects, sampleAirReadings } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'
import { BorderBeam } from './magicui/BorderBeam'

export default function SelectionSection() {
  const [selectedId, setSelectedId] = useState(sampleAirReadings[0].id)
  const featured = projects[0]
  const current = sampleAirReadings.find((item) => item.id === selectedId) ?? sampleAirReadings[0]

  return (
    <section id="work" className="piece-2" aria-labelledby="work-heading">
      <BlurFade className="work" inView offset={12} duration={0.48}>
        <div className="signal-panel">
          <BorderBeam size={140} duration={10} borderWidth={1.5} colorFrom="#2563eb" colorTo="#60a5fa" />
          <div className="signal-panel-head">
            <div>
              <h2 id="work-heading">Smart Air Quality Monitoring</h2>
              <p className="sample-note">
                IoT &amp; ML pollution classification · {featured.team} · {featured.source}
              </p>
            </div>
            <span className="sample-note">Sample reading preview</span>
          </div>

          <p className="context" style={{ marginTop: '1.1rem', maxWidth: '62ch' }}>
            {featured.summary}
          </p>

          <ol className="sensor-pipeline" aria-label="Air quality data pipeline">
            {featured.pipeline.map((step, index) => (
              <li
                key={step.stage}
                className={`sensor-stage ${index === 3 ? 'is-active' : ''}`}
              >
                <strong>{step.stage}</strong>
                <span>{step.detail}</span>
              </li>
            ))}
          </ol>

          <div className="choice-controls" role="group" aria-label="Choose a sample air reading">
            {sampleAirReadings.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className="choice-btn"
                aria-pressed={sample.id === current.id}
                onClick={() => setSelectedId(sample.id)}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <div className={`signal-sample-output tone-${current.tone}`}>
            <div className="signal-sample-output-top">
              <strong>
                {current.label} (illustrative)
              </strong>
              <span className={`signal-reading-status tone-${current.tone}`} aria-live="polite">
                Output: {current.category}
              </span>
            </div>
            <p className="signal-sample-sensors">
              MQ135: {current.mq135} · MQ7: {current.mq7} · DHT11: {current.dht11}
            </p>
            <p>{current.outcome}</p>
          </div>
        </div>
      </BlurFade>

      <BlurFade className="records" inView delay={0.1} offset={12} duration={0.48}>
      <aside aria-label="Selected projects in order">
        <p className="records-lead">Four documented builds, in reading order</p>
        <ul className="selection-list">
          {projects.map((project) => (
            <li key={project.id}>
              <a
                href={
                  project.id === 'air-quality'
                    ? '#work'
                    : project.id === 'ai-scheduler'
                      ? '#detail'
                      : project.id === 'invoicing'
                        ? '#invoicing'
                        : '#index'
                }
              >
                <strong>{project.shortTitle}</strong>
                <span>
                  {project.kind} · {project.team}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
      </BlurFade>
    </section>
  )
}
