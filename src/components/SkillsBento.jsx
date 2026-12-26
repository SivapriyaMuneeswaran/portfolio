import { useState } from 'react'
import { FaCss3Alt, FaHtml5, FaJava, FaPython, FaReact } from 'react-icons/fa'
import { SiC, SiCelery, SiDjango, SiJavascript, SiMysql } from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import { BlurFade } from './magicui/BlurFade'

const allSkills = [
  { name: 'Python', category: 'Languages', group: 'Programming', icon: FaPython },
  { name: 'Java', category: 'Languages', group: 'Programming', icon: FaJava },
  { name: 'C', category: 'Languages', group: 'Programming', icon: SiC },
  { name: 'JavaScript', category: 'Web', group: 'Web frontend', icon: SiJavascript },
  { name: 'React', category: 'Web', group: 'UI library', icon: FaReact },
  { name: 'HTML', category: 'Web', group: 'Markup', icon: FaHtml5 },
  { name: 'CSS', category: 'Web', group: 'Styling', icon: FaCss3Alt },
  { name: 'Django', category: 'Web', group: 'Backend & REST', icon: SiDjango },
  { name: 'Celery & Redis', category: 'Data', group: 'Task queue', icon: SiCelery },
  { name: 'MySQL', category: 'Data', group: 'Database', icon: SiMysql },
  { name: 'Microsoft Azure', category: 'Data', group: 'Cloud (Certified)', icon: VscAzure },
]

const filters = [
  { id: 'All', label: 'All skills' },
  { id: 'Languages', label: 'Languages' },
  { id: 'Web', label: 'Web & frameworks' },
  { id: 'Data', label: 'Data & cloud' },
]

export default function SkillsBento() {
  const [filter, setFilter] = useState('All')
  const visible =
    filter === 'All' ? allSkills : allSkills.filter((skill) => skill.category === filter)

  return (
    <section id="skills" className="bento-section" aria-labelledby="skills-heading">
      <div className="bento-shell">
        <div className="section-head">
          <div>
            <h2 id="skills-heading">Technical stack</h2>
          </div>
          <div className="seg-group" role="group" aria-label="Filter technical skills">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="seg-btn"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <BlurFade inView duration={0.38} offset={8}>
          <div className="skills-grid" aria-live="polite">
            {visible.map((skill) => {
              const Icon = skill.icon
              return (
                <div key={skill.name} className="skill-tile">
                  <span className="skill-icon-box" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <strong>{skill.name}</strong>
                    <span>{skill.group}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
