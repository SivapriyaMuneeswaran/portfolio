import { useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { profile, projects } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'
import { BorderBeam } from './magicui/BorderBeam'

export default function EnquirySection({ shortlistIds }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [draftOpened, setDraftOpened] = useState(false)

  const chosenProjects = projects.filter((project) => shortlistIds.includes(project.id))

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
    <section id="contact" className="piece-9" aria-labelledby="contact-heading">
      <BlurFade className="work" inView offset={12} duration={0.48}>
      <aside className="enquiry-bookend" aria-label="Selected projects and direct contact">
        <BorderBeam size={120} duration={11} delay={2} borderWidth={1.5} colorFrom="#3b82f6" colorTo="#93c5fd" />
        <div>
          <h2>Selected for this conversation</h2>
          {chosenProjects.length > 0 ? (
            <ul className="enquiry-chosen-list">
              {chosenProjects.map((project) => (
                <li key={project.id}>
                  <strong>{project.shortTitle}</strong> — {project.team}, {project.source}
                </li>
              ))}
            </ul>
          ) : (
            <p className="enquiry-bookend-note">
              General inquiry — no specific project selected.
            </p>
          )}
        </div>

        <div className="enquiry-bookend-status">
          <span className="enquiry-bookend-label">Current status</span>
          <p>{profile.availability}</p>
        </div>

        <ul className="enquiry-direct-links">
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
      </aside>
      </BlurFade>

      <div className="context enquiry-context-block">
        <h2 id="contact-heading">Start a conversation</h2>
        <p className="context">
          {profile.availability} Reach out directly by email, phone, or LinkedIn, or prepare a draft message below.
        </p>
        <a
          href={profile.cvHref}
          download={profile.cvFilename}
          className="ts-button ts-button-secondary"
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <FiDownload aria-hidden="true" />
            Download CV (PDF)
          </span>
        </a>
      </div>

      <form className="action enquiry-form" onSubmit={handleSubmit}>
        <div className="enquiry-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={formState.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />
        </div>

        <div className="enquiry-field">
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formState.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </div>

        <div className="enquiry-field">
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

        <div className="enquiry-field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            value={formState.message}
            onChange={handleChange}
            required
          />
        </div>

        <div className="enquiry-form-actions">
          <button type="submit" className="ts-button ts-button-accent">
            <span>Open email draft</span>
          </button>
          <p className="draft-hint">
            Opens your email app with a draft. Nothing is sent from this page.
          </p>
        </div>

        {draftOpened && (
          <p className="draft-status" role="status">
            Draft prepared for your email app. Check and press send there, or email {profile.email} directly.
          </p>
        )}
      </form>
    </section>
  )
}
