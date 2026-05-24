import { useState, useEffect } from 'react'
import { useLang } from '../context/LangContext'
import { content } from '../data/content'

function useTypewriter(words) {
  const [state, setState] = useState({ wi: 0, ci: 0, phase: 'typing' })

  useEffect(() => {
    setState({ wi: 0, ci: 0, phase: 'typing' })
  }, [words])

  useEffect(() => {
    const { wi, ci, phase } = state
    const word = words[wi % words.length]
    let delay, next

    if (phase === 'typing') {
      if (ci < word.length) {
        delay = 100
        next = { ...state, ci: ci + 1 }
      } else {
        delay = 2200
        next = { ...state, phase: 'erasing' }
      }
    } else {
      if (ci > 0) {
        delay = 48
        next = { ...state, ci: ci - 1 }
      } else {
        delay = 380
        next = { wi: wi + 1, ci: 0, phase: 'typing' }
      }
    }

    const t = setTimeout(() => setState(next), delay)
    return () => clearTimeout(t)
  }, [state, words])

  const { wi, ci } = state
  return words[wi % words.length].slice(0, ci)
}

export default function Hero() {
  const { lang } = useLang()
  const t = content[lang].hero
  const typed = useTypewriter(t.roles)

  return (
    <section id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-content">
          <p className="hero-greeting">{t.greeting}</p>
          <h1 className="hero-name">{t.name}</h1>
          <div className="hero-typed-row">
            <span className="prompt">$</span>
            <span>{typed}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </div>
          <p className="hero-desc">{t.description}</p>
          <div className="hero-cta">
            <a className="btn-primary" href="#projects">{t.cta}</a>
            <a className="btn-outline" href="#contact">{t.ctaContact}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
