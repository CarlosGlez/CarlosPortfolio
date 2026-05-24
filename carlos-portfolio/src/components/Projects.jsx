import { useLang } from '../context/LangContext'
import { content } from '../data/content'

export default function Projects() {
  const { lang } = useLang()
  const t = content[lang].projects

  return (
    <section id="projects">
      <div className="wrap">
        <p className="section-label">03. projects</p>
        <h2 className="section-title">{t.title}</h2>
        <div className="projects-grid">
          {t.items.map(p => (
            <article className="project-card" key={p.name}>
              <div className="project-header">
                <h3 className="project-name">{p.name}</h3>
                <span className="project-year">{p.year}</span>
              </div>
              <p className="project-desc">{p.description}</p>
              <div className="project-tags">
                {p.tags.map(tag => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
