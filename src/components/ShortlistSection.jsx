import { projects } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'

export default function ShortlistSection({ shortlistIds, onToggleShortlist, onClearShortlist }) {
  const chosenProjects = projects.filter((project) => shortlistIds.includes(project.id))

  return (
    <section id="shortlist" className="piece-8" aria-labelledby="shortlist-heading">
      <BlurFade className="work" inView offset={12} duration={0.48}>
      <div className="shortlist-panel">
        <div className="shortlist-options" role="group" aria-label="Projects to discuss">
          {projects.map((project) => {
            const checked = shortlistIds.includes(project.id)
            return (
              <label key={project.id} className="shortlist-option">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleShortlist(project.id)}
                />
                <div>
                  <strong>{project.shortTitle}</strong>
                  <span>
                    {project.kind} · {project.team}
                  </span>
                </div>
              </label>
            )
          })}
        </div>

        <div className="shortlist-summary">
          <p aria-live="polite">
            {chosenProjects.length === 0
              ? 'No projects selected yet. Your enquiry will be sent as a general note.'
              : `${chosenProjects.length} selected: ${chosenProjects.map((item) => item.shortTitle).join(', ')}.`}
          </p>
          {chosenProjects.length > 0 && (
            <button
              type="button"
              className="ts-link-btn"
              onClick={onClearShortlist}
            >
              Clear selection
            </button>
          )}
        </div>
      </div>
      </BlurFade>

      <h2 id="shortlist-heading" className="heading">
        Pick projects to discuss
      </h2>

      <div className="action piece-8-action">
        <a href="#contact" className="ts-button">
          <span>Continue to contact</span>
        </a>
        <p className="sample-note">
          Selected titles carry straight into your email draft.
        </p>
      </div>
    </section>
  )
}
