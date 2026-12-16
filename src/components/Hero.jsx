import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero-meta type-small" data-intro>
        <span><i className="status-dot" /> Open to work</span>
        <span>{profile.location}</span>
      </div>
      <h1 id="hero-title" className="hero-title" data-intro>{profile.name}</h1>
      <div className="hero-panel" data-intro>
        <div className="hero-copy">
          <p className="type-small hero-role">{profile.role}</p>
          <p className="hero-statement">Full-stack software.<br /><em>Applied AI.</em></p>
          <p className="hero-description">{profile.heroText}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span className="arrow arrow-down-right" aria-hidden="true" /></a>
            <a className="text-link" href={profile.resumeUrl} download={profile.resumeFileName}>Résumé <span className="arrow arrow-down" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-orbit">
            <div className="orbit-track" aria-hidden="true"><i /></div>
            <div className="portrait-disc">
              <img src={profile.image} width="1254" height="1254" alt={profile.name} fetchPriority="high" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
