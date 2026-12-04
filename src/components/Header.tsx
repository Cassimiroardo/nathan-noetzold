import { useEffect, useState } from 'react'
import { IDIOMAS } from '../i18n/tipos'
import { usePreferencias } from '../preferencias'
import { EVENTO_FADA } from '../zelda/som'

function SwitchCurso() {
  const { t, curso, alternarCurso } = usePreferencias()
  const [balao, setBalao] = useState(false)

  useEffect(() => {
    let tempo = 0
    const mostrar = () => {
      setBalao(true)
      window.clearTimeout(tempo)
      tempo = window.setTimeout(() => setBalao(false), 1600)
    }
    window.addEventListener(EVENTO_FADA, mostrar)
    return () => {
      window.removeEventListener(EVENTO_FADA, mostrar)
      window.clearTimeout(tempo)
    }
  }, [])

  const portugues = curso === 'portugues'
  return (
    <div className="switch-curso">
      <button
        type="button"
        role="switch"
        aria-checked={portugues}
        aria-label={`${t.seletores.curso}: ${t.seletores.cursos[curso]}`}
        className="switch"
        onClick={alternarCurso}
      >
        <span className={`switch__opcao${portugues ? '' : ' switch__opcao--ativa'}`}>
          <span className="switch__longo">{t.seletores.cursos.ingles}</span>
          <span className="switch__curto">{t.seletores.cursosCurto.ingles}</span>
        </span>
        <span className={`switch__opcao${portugues ? ' switch__opcao--ativa' : ''}`}>
          <span className="switch__longo">{t.seletores.cursos.portugues}</span>
          <span className="switch__curto">{t.seletores.cursosCurto.portugues}</span>
        </span>
        <span className={`switch__trilho${portugues ? ' switch__trilho--dir' : ''}`} aria-hidden="true" />
      </button>
      <span className={`balao${balao ? ' balao--visivel' : ''}`} aria-hidden="true">
        {t.seletores.heyListen}
      </span>
    </div>
  )
}

function SeletorIdioma() {
  const { t, idioma, setIdioma } = usePreferencias()
  return (
    <div className="idiomas" role="group" aria-label={t.seletores.idioma}>
      {IDIOMAS.map((i) => (
        <button
          key={i}
          type="button"
          lang={i}
          aria-pressed={idioma === i}
          aria-label={t.seletores.idiomas[i]}
          className={idioma === i ? 'ativo' : undefined}
          onClick={() => setIdioma(i)}
        >
          {i.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Header() {
  const { t } = usePreferencias()
  const links = [
    ['#sobre', t.nav.sobre],
    ['#aulas', t.nav.aulas],
    ['#valor', t.nav.valor],
    ['#comecar', t.nav.comecar],
    ['#duvidas', t.nav.duvidas],
  ] as const

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#topo" className="marca">
          Nathan <span>Noetzold</span>
        </a>
        <nav className="header__nav" aria-label="Menu">
          {links.map(([href, rotulo]) => (
            <a key={href} href={href}>
              {rotulo}
            </a>
          ))}
        </nav>
        <div className="header__controles">
          <SwitchCurso />
          <SeletorIdioma />
        </div>
      </div>
    </header>
  )
}
