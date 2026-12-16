import { about, profile, skillGroups } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="about-section section" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div data-reveal>
          <p className="type-small section-label">About</p>
          <h2 id="about-title">Engineering<br />approach<span className="heading-dot">.</span></h2>
        </div>
        <div className="about-copy" data-reveal>
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="type-small about-location">{profile.location}
            {about.facts.map(({ label, value }) => (
              <span className="about-fact" key={label}><span aria-hidden="true"> / </span>{value}{label === 'Experience' ? ' experience' : ''}</span>
            ))}</p>
        </div>
        <dl className="stats" data-reveal>
          {about.stats.map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
      <div id="skills" className="shell skills-grid" data-reveal>
        <h3 className="type-small">Toolkit</h3>
        {skillGroups.map(({ category, items }) => (
          <div key={category}>
            <h4>{category}</h4>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
