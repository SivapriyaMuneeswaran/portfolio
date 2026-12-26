import { FaMicrosoft, FaRobot } from 'react-icons/fa'
import { certifications, internship, projects } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'

const certIcons = {
  azure: FaMicrosoft,
  'ai-fullstack': FaRobot,
}

export default function IndexSection({ shortlistIds, onToggleShortlist }) {
  return (
    <section id="index" className="piece-6" aria-labelledby="index-heading">
      <BlurFade className="records" inView offset={12} duration={0.48}>
        <div className="index-header">
          <h2 id="index-heading">Work, internship, and certifications</h2>
          <p className="sample-note">
            Select projects to include them in your enquiry below
          </p>
        </div>

        <ul className="index-list">
          {projects.map((project) => {
            const selected = shortlistIds.includes(project.id)
            return (
              <li key={project.id} className="index-row">
                <div className="index-row-title">
                  <strong>{project.title}</strong>
                  <span>{project.source}</span>
                </div>
                <div className="index-row-meta">
                  {project.kind} · {project.team}
                </div>
                <div className="index-row-meta">
                  {project.tech.slice(0, 3).join(', ')}
                </div>
                <div className="index-row-action">
                  <button
                    type="button"
                    className="shortlist-pill-btn"
                    aria-pressed={selected}
                    onClick={() => onToggleShortlist(project.id)}
                  >
                    {selected ? 'Shortlisted' : 'Add to enquiry'}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="index-sub-group">
          <h3>Internship experience</h3>
          <ul className="index-list">
            <li className="index-row">
              <div className="index-row-title">
                <strong>{internship.company}</strong>
                <span>{internship.description}</span>
              </div>
              <div className="index-row-meta">{internship.role}</div>
              <div className="index-row-meta">{internship.period}</div>
              <div className="index-row-action index-row-meta">{internship.location}</div>
            </li>
          </ul>
        </div>

        <div className="index-sub-group">
          <h3>Certifications</h3>
          <ul className="index-list">
            {certifications.map((cert) => {
              const Icon = certIcons[cert.id] || FaMicrosoft
              return (
                <li key={cert.id} className="index-row">
                  <div className="index-row-title">
                    <strong className="cert-row-icon">
                      <Icon aria-hidden="true" />
                      <span>{cert.title}</span>
                    </strong>
                    <span>Issued by {cert.issuer}</span>
                  </div>
                  <div className="index-row-meta">Credential</div>
                  <div className="index-row-meta">{cert.status}</div>
                  <div className="index-row-action index-row-meta">—</div>
                </li>
              )
            })}
          </ul>
        </div>
      </BlurFade>
    </section>
  )
}
