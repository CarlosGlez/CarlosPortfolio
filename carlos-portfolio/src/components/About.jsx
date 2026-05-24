import { useLang } from '../context/LangContext'
import { content } from '../data/content'

export default function About() {
  const { lang } = useLang()
  const t = content[lang].about

  return (
    <section id="about">
      <div className="wrap">
        <p className="section-label">01. about</p>
        <h2 className="section-title">{t.title}</h2>
        <div className="about-inner">
          <div className="about-text">
            {t.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="about-quick">
            {t.quick.map(item => (
              <div className="about-quick-item" key={item.label}>
                <span className="aq-label">{item.label}</span>
                <span className="aq-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
