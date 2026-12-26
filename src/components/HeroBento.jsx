import { FaLinkedinIn } from 'react-icons/fa'
import { FiArrowRight, FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { certifications, profile, projects } from '../data/portfolio'
import { BlurFade } from './magicui/BlurFade'
import { BorderBeam } from './magicui/BorderBeam'
import { ShimmerButton } from './magicui/ShimmerButton'

export default function HeroBento() {
  return (
    <section id="hero" className="hero-bento-section" aria-label="Introduction">
      <div className="bento-shell">
        <div className="hero-bento-grid">
          <BlurFade className="hero-main-wrap" delay={0.04} duration={0.45} offset={10}>
            <div className="bento-card hero-main-card">
              <div className="hero-availability">
                <span className="status-dot" aria-hidden="true" />
                <span>Open to entry-level software roles</span>
              </div>

              <div className="hero-copy">
                <h1 className="hero-title">
                  {profile.name}
                  <span>.</span>
                  <br />
                  Software Developer
                </h1>
                <p className="hero-subtitle">
                  Building practical software across Python, React, Django, and IoT in Madurai. Analytics intern at RECCSAR Private Limited and Microsoft Azure Fundamentals certified.
                </p>
              </div>

              <div>
                <div className="hero-cta-row">
                  <ShimmerButton href="#projects" borderRadius="12px">
                    Explore projects
                    <FiArrowRight aria-hidden="true" />
                  </ShimmerButton>
                  <a href="#contact" className="btn-ghost">
                    <FiMail aria-hidden="true" />
                    <span>Get in touch</span>
                  </a>
                  <a
                    href={profile.cvHref}
                    download={profile.cvFilename}
                    className="btn-ghost"
                  >
                    <FiDownload aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>

                <div className="hero-social-row" aria-label="Direct contact links">
                  <a href={`mailto:${profile.email}`} className="icon-link">
                    <FiMail aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <a
                    href={profile.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                  >
                    <FaLinkedinIn aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a href={profile.phoneHref} className="icon-link">
                    <FiPhone aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </BlurFade>

          <BlurFade className="hero-side-col" delay={0.12} duration={0.45} offset={10}>
            <aside className="bento-card-dark hero-profile-card" aria-label="Quick profile facts">
              <BorderBeam size={110} duration={10} borderWidth={1.5} colorFrom="#2563eb" colorTo="#93c5fd" />
              <div className="profile-card-head">
                <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Profile snapshot</h2>
                <span>Class of 2026</span>
              </div>

              <ul className="profile-facts">
                <li>
                  <span>Location</span>
                  <strong>
                    <FiMapPin aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 4, color: '#93c5fd' }} />
                    {profile.location}
                  </strong>
                </li>
                <li>
                  <span>Degree</span>
                  <strong>B.E. Computer Science</strong>
                </li>
                <li>
                  <span>CGPA</span>
                  <strong>7.9 (up to 6th sem)</strong>
                </li>
                <li>
                  <span>Internship</span>
                  <strong>RECCSAR Pvt. Ltd.</strong>
                </li>
                <li>
                  <span>Languages</span>
                  <strong>{profile.spokenLanguages.join(' · ')}</strong>
                </li>
              </ul>
            </aside>

            <div className="hero-metrics-pair">
              <a href="#projects" className="metric-tile metric-tile-accent">
                <span className="metric-value">{projects.length}</span>
                <span className="metric-label">Documented builds</span>
              </a>
              <a href="#experience" className="metric-tile">
                <span className="metric-value">{certifications.length}</span>
                <span className="metric-label">Certifications</span>
              </a>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
