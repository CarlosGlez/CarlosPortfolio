import { useLang } from '../context/LangContext'
import { content } from '../data/content'

export default function Skills() {
  const { lang } = useLang()
  const t = content[lang].skills

  return (
    <section id="skills" style={{ background: 'rgba(30,41,59,0.4)' }}>
      <div className="wrap">
        <p className="section-label">02. skills</p>
        <h2 className="section-title">{t.title}</h2>
        <div className="skills-grid">
          {t.categories.map(cat => (
            <div className="skill-card" key={cat.name}>
              <p className="skill-card-title">{cat.name}</p>
              <div className="skill-tags">
                {cat.items.map(item => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
