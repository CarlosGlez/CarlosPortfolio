import { useLang } from '../context/LangContext'
import { content } from '../data/content'

export default function Education() {
  const { lang } = useLang()
  const t = content[lang].education

  return (
    <section id="education" style={{ background: 'rgba(30,41,59,0.4)' }}>
      <div className="wrap">
        <p className="section-label">04. education</p>
        <h2 className="section-title">{t.title}</h2>
        <div className="edu-card">
          <div>
            <p className="edu-degree">{t.degree}</p>
            <p className="edu-institution">{t.institution}</p>
            <p className="edu-location">{t.location}</p>
            <ul className="edu-highlights">
              {t.highlights.map(h => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <div className="edu-badge">
            <p className="edu-expected">{t.expected}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
