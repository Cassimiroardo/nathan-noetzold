import foto from '../assets/foto.webp'
import { usePreferencias } from '../preferencias'
import { Icone } from '../zelda/icones'

export function Hero() {
  const { t, linkWhatsapp } = usePreferencias()
  return (
    <section id="topo" className="hero">
      <div className="container hero__grid">
        <div className="hero__texto">
          <p className="hero__pre">{t.hero.pre}</p>
          <h1 className="hero__titulo">
            Nathan
            <br />
            Noetzold
          </h1>
          <p className="hero__publico">{t.hero.publico}</p>
          <p className="hero__sub">{t.hero.subtitulo}</p>
          <div className="hero__acoes">
            <a className="botao botao--primario" href={linkWhatsapp} target="_blank" rel="noreferrer">
              <Icone.whatsapp className="botao__icone" />
              {t.hero.cta}
            </a>
            <a className="botao botao--linha" href="#aulas">
              {t.hero.secundario}
            </a>
          </div>
          <ul className="selos">
            {t.hero.selos.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="hero__foto">
          <img src={foto} alt={t.hero.fotoAlt} width={864} height={864} />
          <span className="brilho brilho--1" aria-hidden="true" />
          <span className="brilho brilho--2" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
