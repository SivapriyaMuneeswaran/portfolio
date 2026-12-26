import { useState } from 'react'
import { projects } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'
import { MagicCard } from './magicui/MagicCard'

const anchorProject = projects.find((project) => project.id === 'invoicing')
const swapOptions = projects.filter((project) => project.id !== 'invoicing')

export default function ChoiceSection() {
  const [rightId, setRightId] = useState('ai-scheduler')
  const rightProject = swapOptions.find((project) => project.id === rightId) ?? swapOptions[0]

  return (
    <section id="compare" className="piece-3" aria-labelledby="compare-heading">
      <BlurFade className="heading" inView offset={12} duration={0.45}>
        <div className="compare-header">
          <h2 id="compare-heading" className="heading">
            How two systems differ
          </h2>
          <div className="choice-controls" role="group" aria-label="Select project to compare beside Automated Invoicing">
            {swapOptions.map((project) => (
              <button
                key={project.id}
                type="button"
                className="choice-btn"
                aria-pressed={project.id === rightProject.id}
                onClick={() => setRightId(project.id)}
              >
                {project.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </BlurFade>

      <MagicCard
        className="other"
        surfaceColor="var(--paper-alt)"
        borderColor="var(--line)"
        gradientFrom="#2563eb"
        gradientTo="#93c5fd"
        gradientColor="#2563eb"
        gradientOpacity={0.07}
      >
        <article className="compare-card compare-card-anchor" style={{ border: 'none', background: 'transparent' }}>
          <p className="compare-meta">
            Fixed reference · {anchorProject.kind} · {anchorProject.team}
          </p>
          <h3>{anchorProject.title}</h3>
          <p>{anchorProject.summary}</p>
          <ul className="compare-tech" aria-label="Technologies used">
            {anchorProject.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <p className="compare-diff">
            <strong>Key difference:</strong> {anchorProject.oneLineDiff}
          </p>
        </article>
      </MagicCard>

      <MagicCard
        className="work"
        surfaceColor="var(--ink)"
        borderColor="rgba(255, 255, 255, 0.08)"
        gradientFrom="#3b82f6"
        gradientTo="#93c5fd"
        gradientColor="#3b82f6"
        gradientOpacity={0.16}
      >
        <article className="compare-card compare-card-swap" aria-live="polite" style={{ border: 'none', background: 'transparent' }}>
          <div key={rightProject.id} className="compare-card-swap-inner is-entering" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            <p className="compare-meta">
              Selected comparison · {rightProject.kind} · {rightProject.team}
            </p>
            <h3>{rightProject.title}</h3>
            <p>{rightProject.summary}</p>
            <ul className="compare-tech" aria-label="Technologies used">
              {rightProject.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <p className="compare-diff">
              <strong>Key difference:</strong> {rightProject.oneLineDiff}
            </p>
          </div>
        </article>
      </MagicCard>
    </section>
  )
}
