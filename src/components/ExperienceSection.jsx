import { FaMicrosoft, FaRobot } from 'react-icons/fa'
import { certifications, education, internship } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'

const certIcons = {
  azure: FaMicrosoft,
  'ai-fullstack': FaRobot,
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="bento-section" aria-labelledby="experience-heading">
      <div className="bento-shell">
        <div className="section-head">
          <div>
            <h2 id="experience-heading">Experience and education</h2>
          </div>
          <p>
            Internship delivery, verified certifications, and academic track from Madurai.
          </p>
        </div>

        <div className="exp-grid">
          <BlurFade className="span-6 exp-stack" inView duration={0.4} offset={10}>
            <div className="bento-card">
              <p className="exp-card-label">Internship · {internship.period}</p>
              <h3>{internship.company}</h3>
              <p className="exp-sub">
                {internship.role} · {internship.location}
              </p>
              <p className="exp-body">{internship.description}</p>
            </div>

            <div className="bento-card">
              <p className="exp-card-label">Credentials</p>
              <h3>Certifications</h3>
              <div className="cert-list">
                {certifications.map((cert) => {
                  const Icon = certIcons[cert.id] || FaMicrosoft
                  return (
                    <div key={cert.id} className="cert-item">
                      <div className="cert-item-left">
                        <Icon aria-hidden="true" />
                        <div>
                          <strong>{cert.title}</strong>
                          <span>{cert.issuer}</span>
                        </div>
                      </div>
                      <span className="cert-status">{cert.status}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </BlurFade>

          <BlurFade className="span-6" inView delay={0.08} duration={0.4} offset={10}>
            <div className="bento-card" style={{ height: '100%' }}>
              <p className="exp-card-label">Academics</p>
              <h3>Education timeline</h3>

              <ol className="timeline-list">
                {education.map((entry) => (
                  <li key={entry.year} className="timeline-entry">
                    <span className="timeline-year">{entry.year}</span>
                    <h4>{entry.degree}</h4>
                    <p>{entry.institution}</p>
                    <p className="timeline-result">{entry.result}</p>
                  </li>
                ))}
              </ol>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
