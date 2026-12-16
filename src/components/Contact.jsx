import { profile, socials } from '../data/portfolio'

export default function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-main">
          <div>
            <p className="type-small section-label">Contact</p>
            <h2 id="contact-title">Let’s work<br />together<span>.</span></h2>
          </div>
          <div className="contact-links">
            <p>I’m open to full-time roles and freelance projects.</p>
            <a className="button button-dark" href={`mailto:${profile.email}`}>Email me <span className="arrow arrow-up-right" aria-hidden="true" /></a>
            <a className="text-link" href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone} <span className="arrow arrow-up-right" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <ul aria-label="Social links">
            {socials.filter(({ icon }) => icon !== 'mail').map(({ name, url }) => (
              <li key={name}><a href={url} target="_blank" rel="noreferrer">{name} <span className="arrow arrow-up-right" aria-hidden="true" /></a></li>
            ))}
          </ul>
          <a href="#home">Back to top <span className="arrow arrow-up" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
