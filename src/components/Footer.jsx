import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span>
          &copy; {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <nav className="site-footer-links" aria-label="Footer">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.cvHref} download={profile.cvFilename}>
            CV (PDF)
          </a>
          <a href="#hero">Back to top</a>
        </nav>
      </div>
    </footer>
  )
}
