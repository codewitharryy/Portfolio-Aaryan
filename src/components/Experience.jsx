import { education, experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section shell experience-section" aria-labelledby="experience-title">
      <header className="section-heading" data-reveal>
        <div>
          <p className="type-small section-label">Career</p>
          <h2 id="experience-title">Experience<span className="heading-dot">.</span></h2>
        </div>
      </header>
      <div className="experience-list" data-reveal>
        {experience.map(({ company, role, period, location, points, stack }, index) => (
          <details key={company} open={index === 0}>
            <summary>
              <span className="experience-period type-small">{period}</span>
              <span className="experience-name"><strong>{company}</strong><span>{role}</span></span>
              <span className="experience-toggle" aria-hidden="true" />
            </summary>
            <div className="experience-body">
              <p className="type-small">{location}</p>
              <ul className="experience-points">{points.map((point) => <li key={point}>{point}</li>)}</ul>
              <ul className="tags">{stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </details>
        ))}
      </div>
      <div className="education" id="education" data-reveal>
        <h3 className="type-small">Education</h3>
        <ul>
          {education.map(({ title, org, period, detail }) => (
            <li key={title}>
              <p className="type-small">{period}</p>
              <h4>{title}</h4>
              <p>{org}</p>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
