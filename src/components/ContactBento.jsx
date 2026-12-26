import { useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { FiDownload, FiMail, FiMapPin, FiPhone, FiSend, FiX } from 'react-icons/fi'
import { profile, projects } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'
import { BorderBeam } from './magicui/BorderBeam'

export default function ContactBento({
  shortlistIds,
  onToggleShortlist,
  onClearShortlist,
}) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [draftOpened, setDraftOpened] = useState(false)

  const chosenProjects = projects.filter((p) => shortlistIds.includes(p.id))

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    if (draftOpened) setDraftOpened(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const projectLine =
      chosenProjects.length > 0
        ? `Projects of interest: ${chosenProjects.map((item) => `${item.title} (${item.team})`).join('; ')}\n\n`
        : ''
    const subjectText =
      formState.subject.trim() ||
      (chosenProjects.length > 0
        ? `Inquiry about ${chosenProjects.map((item) => item.shortTitle).join(', ')}`
        : 'Portfolio inquiry')
    const bodyText = `From: ${formState.name} (${formState.email})\n\n${projectLine}${formState.message}`
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`
    window.open(mailtoUrl, '_self')
    setDraftOpened(true)
  }

  return (
    <section id="contact" className="bento-section" aria-labelledby="contact-heading">
      <div className="bento-shell">
        <div className="section-head">
          <div>
            <h2 id="contact-heading">Start a conversation</h2>
          </div>
          <p>{profile.availability}</p>
        </div>

        <div className="contact-grid">
          <BlurFade className="span-5" inView duration={0.4} offset={10}>
            <aside className="bento-card-dark" aria-label="Selected projects and direct contact">
              <BorderBeam size={120} duration={11} delay={1.5} borderWidth={1.5} colorFrom="#10b981" colorTo="#86efac" />

              <div className="contact-dark-inner">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>
                      Direct contact
                    </h3>
                    <p style={{ color: '#cbd5e1', fontSize: '0.94rem' }}>
                      Reach out directly or attach projects from the showcase above into your email draft.
                    </p>
                  </div>

                  <div className="selected-box">
                    <div className="selected-box-head">
                      <span>Selected projects ({chosenProjects.length})</span>
                      {chosenProjects.length > 0 && (
                        <button
                          type="button"
                          className="clear-link"
                          onClick={onClearShortlist}
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    {chosenProjects.length > 0 ? (
                      <div className="selected-chips">
                        {chosenProjects.map((project) => (
                          <span key={project.id} className="selected-chip">
                            <span>{project.shortTitle}</span>
                            <button
                              type="button"
                              aria-label={`Remove ${project.shortTitle}`}
                              onClick={() => onToggleShortlist(project.id)}
                            >
                              <FiX aria-hidden="true" />
                            </button>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p style={{ fontSize: '0.84rem', color: '#94a3b8' }}>
                        No projects attached — your message will be sent as a general inquiry.
                      </p>
                    )}
                  </div>
                </div>

                <ul className="contact-links-list">
                  <li>
                    <a href={`mailto:${profile.email}`}>
                      <FiMail aria-hidden="true" />
                      <span>{profile.email}</span>
                    </a>
                  </li>
                  <li>
                    <a href={profile.phoneHref}>
                      <FiPhone aria-hidden="true" />
                      <span>{profile.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
                      <FaLinkedinIn aria-hidden="true" />
                      <span>{profile.linkedinLabel}</span>
                    </a>
                  </li>
                  <li>
                    <span>
                      <FiMapPin aria-hidden="true" />
                      <span>{profile.location}</span>
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
          </BlurFade>

          <BlurFade className="span-7" inView delay={0.08} duration={0.4} offset={10}>
            <div className="bento-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <div className="field-group">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Alex Kumar"
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="contact-email">Your email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="alex@example.com"
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-subject">Subject (optional)</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Entry-level software developer role"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    placeholder="Share a role, project, or interview timing."
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-solid">
                    <FiSend aria-hidden="true" />
                    <span>Open email draft</span>
                  </button>
                  <a
                    href={profile.cvHref}
                    download={profile.cvFilename}
                    className="btn-ghost"
                  >
                    <FiDownload aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                </div>

                <p className="form-note">
                  Opens your email app with a pre-filled draft. Nothing is submitted or stored by this site.
                </p>

                {draftOpened && (
                  <p className="form-status" role="status">
                    Draft prepared for your email app. Check and press send there, or email {profile.email} directly.
                  </p>
                )}
              </form>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
