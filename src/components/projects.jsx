import { useRef, useState } from 'react'
import { projects } from '../data/portfolio'
import Icon from './Icon'

function ProjectArt({ project }) {
  return (
    <div className={`project-art art-${project.slug}`} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-diagram">
        {project.slug === 'pulse' ? (
          <div className="pulse-bars">
            {[14, 20, 33, 58, 100, 55, 22, 12, 15, 23, 19, 10, 16, 22, 13].map((height, index) => (
              <i key={index} style={{ '--height': `${height}%` }} />
            ))}
          </div>
        ) : (
          <div className="diagram-steps">
            {project.flow.map((step, index) => (
              <div className="diagram-step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {step}
              </div>
            ))}
          </div>
        )}
      </div>
      <span className="art-name">{project.name}</span>
    </div>
  )
}

export default function Projects() {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)

  function openProject(project) {
    setSelected(project)
    dialog.current.showModal()
  }

  return (
    <section className="section shell" id="projects" aria-labelledby="work-title">
      <header className="section-heading" data-reveal>
        <div>
          <p className="type-small section-label">Portfolio</p>
          <h2 id="work-title">Selected work<span className="heading-dot">.</span></h2>
        </div>
        <a className="text-link" href="https://github.com/codewitharryy" target="_blank" rel="noreferrer">
          All repositories <span className="arrow arrow-up-right" aria-hidden="true" />
        </a>
      </header>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project" key={project.slug} data-reveal>
            <button className="project-cover" onClick={() => openProject(project)}
              aria-label={`View project details for ${project.title}`} aria-haspopup="dialog">
              <ProjectArt project={project} />
              <span className="project-arrow" aria-hidden="true"><i className="arrow arrow-up-right" /></span>
            </button>
            <div className="project-info">
              <p className="type-small">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title"
        onClose={() => setSelected(null)}>
        <div className="dialog-top">
          <p className="type-small">{selected?.category}</p>
          <button type="button" className="dialog-close" onClick={() => dialog.current.close()} aria-label="Close project details">×</button>
        </div>
        {selected && <>
          <h2 id="project-title">{selected.title}</h2>
          <p>{selected.description}</p>
          <ul className="tags" aria-label="Technology">
            {selected.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="dialog-actions">
            <a className="button button-dark" href={selected.link} target="_blank" rel="noreferrer">
              <Icon name="github" size={16} /> View source <span className="arrow arrow-up-right" aria-hidden="true" />
            </a>
            {selected.live && <a className="text-link" href={selected.live} target="_blank" rel="noreferrer">Live demo <span className="arrow arrow-up-right" aria-hidden="true" /></a>}
          </div>
        </>}
      </dialog>
    </section>
  )
}
