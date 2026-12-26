import { FaCss3Alt, FaHtml5, FaJava, FaPython, FaReact } from 'react-icons/fa'
import { SiC, SiCelery, SiDjango, SiJavascript, SiMysql } from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import { education, profile, skillGroups } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'

const skillIconMap = {
  Java: FaJava,
  Python: FaPython,
  C: SiC,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  JavaScript: SiJavascript,
  Django: SiDjango,
  React: FaReact,
  'Celery & Redis': SiCelery,
  MySQL: SiMysql,
  'Microsoft Azure': VscAzure,
}

export default function RoleSection() {
  return (
    <section id="about" className="piece-7" aria-labelledby="about-heading">
      <h2 id="about-heading" className="heading">
        Background and technical stack
      </h2>
      <p className="context">
        {profile.summary}
      </p>

      <BlurFade className="records" inView offset={12} duration={0.48}>
      <div className="role-facts">
        <div className="role-fact-row">
          <h3>Education</h3>
          <div className="role-fact-body edu-list">
            {education.map((entry) => (
              <div key={entry.year} className="edu-item">
                <strong>
                  {entry.degree} · {entry.year}
                </strong>
                <span>
                  {entry.institution} — {entry.result}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="role-fact-row">
          <h3>Technical stack</h3>
          <div className="role-fact-body skill-group-grid">
            {skillGroups.map((group) => (
              <div key={group.category} className="skill-group-item">
                <strong>{group.category}</strong>
                <ul className="skill-icon-list">
                  {group.items.map((item) => {
                    const Icon = skillIconMap[item]
                    return (
                      <li key={item}>
                        {Icon && <Icon aria-hidden="true" />}
                        <span>{item}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="role-fact-row">
          <h3>Spoken languages</h3>
          <div className="role-fact-body">
            <p>{profile.spokenLanguages.join(', ')}</p>
          </div>
        </div>

        <div className="role-fact-row">
          <h3>Scope of previews</h3>
          <div className="role-fact-body">
            <p>
              The air quality readings and invoice ledger rows shown above are labeled sample layouts illustrating real project workflows, not live production data or customer accounts.
            </p>
          </div>
        </div>
      </div>
      </BlurFade>
    </section>
  )
}
