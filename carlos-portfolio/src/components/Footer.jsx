import { useLang } from '../context/LangContext'
import { content } from '../data/content'

export default function Footer() {
  const { lang } = useLang()
  const t = content[lang].footer
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-copy">© {year} Carlos González — {t.rights}</p>
        <p className="footer-built">{t.built} <span>♥</span></p>
      </div>
    </footer>
  )
}
