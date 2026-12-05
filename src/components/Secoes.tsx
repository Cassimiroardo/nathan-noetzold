import { config, linkInstagram } from '../config'
import { usePreferencias } from '../preferencias'
import { Bau, Coracao, FadaIcone, Icone, Rupia, Triangulos } from '../zelda/icones'
import { Velho } from '../zelda/Velho'

function Titulo({ rotulo, titulo, intro }: { rotulo: string; titulo: string; intro?: string }) {
  return (
    <div className="titulo">
      <p className="titulo__rotulo">
        <FadaIcone className="titulo__fada" />
        {rotulo}
      </p>
      <h2>{titulo}</h2>
      {intro && <p className="titulo__intro">{intro}</p>}
    </div>
  )
}

export function Sobre() {
  const { t } = usePreferencias()
  return (
    <section id="sobre" className="secao">
      <div className="container sobre">
        <div className="sobre__texto">
          <Titulo rotulo={t.sobre.rotulo} titulo={t.sobre.titulo} />
          {t.sobre.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <figure className="video">
          {config.videoAula ? (
            <iframe
              className="video__player"
              src={config.videoAula}
              title={t.sobre.video.legenda}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="video__vazio">
              <span className="video__play" aria-hidden="true" />
              <span className="video__em-breve">{t.sobre.video.emBreve}</span>
            </div>
          )}
          <figcaption className="video__legenda">{t.sobre.video.legenda}</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Aulas() {
  const { t } = usePreferencias()
  return (
    <section id="aulas" className="secao secao--suave">
      <div className="container">
        <Titulo rotulo={t.aulas.rotulo} titulo={t.aulas.titulo} intro={t.aulas.intro} />
        <div className="cards">
          {t.aulas.cards.map((c, i) => (
            <article key={c.titulo} className="card">
              <div className="coracoes" aria-hidden="true">
                {Array.from({ length: 4 }, (_, j) => (
                  <Coracao key={j} className={j <= i ? 'coracao' : 'coracao coracao--vazio'} />
                ))}
              </div>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const iconesInventario = [Icone.video, Icone.quadro, Icone.gravacao, Icone.lapis]

export function Recebe() {
  const { t } = usePreferencias()
  return (
    <section className="secao">
      <div className="container">
        <Titulo rotulo={t.recebe.rotulo} titulo={t.recebe.titulo} intro={t.recebe.intro} />
        <ul className="inventario">
          {t.recebe.itens.map((item, i) => {
            const Ic = iconesInventario[i]
            return (
              <li key={item.titulo} className="inventario__item">
                <span className="inventario__slot">
                  <Ic className="inventario__icone" />
                </span>
                <div>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Valor() {
  const { t, preco, linkWhatsapp } = usePreferencias()
  return (
    <section id="valor" className="secao secao--escura">
      <div className="container valor">
        <Titulo rotulo={t.valor.rotulo} titulo={t.valor.titulo} />
        <div className="valor__grid">
          <div className="preco">
            <Rupia className="preco__rupia" />
            <div>
              <p className="preco__valor">{preco}</p>
              <p className="preco__por">{t.valor.porAula}</p>
            </div>
            {t.valor.garantia && <p className="preco__garantia">{t.valor.garantia}</p>}
            <a className="botao botao--claro" href={linkWhatsapp} target="_blank" rel="noreferrer">
              <Icone.whatsapp className="botao__icone" />
              {t.valor.cta}
            </a>
          </div>
          <ul className="lista-check">
            {t.valor.itens.map((item) => (
              <li key={item}>
                <Icone.check className="lista-check__icone" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Politicas() {
  const { t } = usePreferencias()
  return (
    <section className="secao">
      <div className="container">
        <Titulo rotulo={t.politicas.rotulo} titulo={t.politicas.titulo} />
        <div className="politicas">
          {t.politicas.itens.map((p) => (
            <article key={p.titulo} className="politica">
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Comecar() {
  const { t } = usePreferencias()
  return (
    <section id="comecar" className="secao secao--suave">
      <div className="container">
        <Titulo rotulo={t.comecar.rotulo} titulo={t.comecar.titulo} intro={t.comecar.intro} />
        <ol className="passos">
          {t.comecar.passos.map((p, i) => (
            <li key={p.titulo} className="passo">
              <span className="passo__marca">
                {i === t.comecar.passos.length - 1 ? <Bau className="passo__bau" /> : i + 1}
              </span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Duvidas() {
  const { t } = usePreferencias()
  return (
    <section id="duvidas" className="secao">
      <div className="container duvidas">
        <Titulo rotulo={t.duvidas.rotulo} titulo={t.duvidas.titulo} />
        <div className="faq">
          {t.duvidas.itens.map((d) => (
            <details key={d.pergunta} className="faq__item">
              <summary>
                <span>{d.pergunta}</span>
                <span className="faq__seta" aria-hidden="true" />
              </summary>
              <p>{d.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contato() {
  const { t, linkWhatsapp, linkEmail } = usePreferencias()
  const canais = [
    { nome: 'WhatsApp', valor: config.whatsappExibicao, href: linkWhatsapp, Ic: Icone.whatsapp },
    { nome: 'E-mail', valor: config.email, href: linkEmail, Ic: Icone.email },
    { nome: 'Instagram', valor: `@${config.instagram}`, href: linkInstagram, Ic: Icone.instagram },
  ]
  return (
    <section id="contato" className="secao secao--escura">
      <div className="container contato">
        <Titulo rotulo={t.contato.rotulo} titulo={t.contato.titulo} intro={t.contato.texto} />

        <div className="contato__cena">
          <Velho className="contato__velho" />
          {/* Referência a Zelda: fica sempre em inglês, em qualquer idioma do site. */}
          <p className="contato__fala" lang="en">
            It&rsquo;s dangerous to go alone! Take&nbsp;this.
          </p>
        </div>

        <ul className="canais">
          {canais.map(({ nome, valor, href, Ic }) => (
            <li key={nome}>
              <a className="canal" href={href} target="_blank" rel="noreferrer">
                <span className="canal__slot">
                  <Ic className="canal__icone" />
                </span>
                <span className="canal__texto">
                  <span className="canal__nome">{nome}</span>
                  <span className="canal__valor">{valor}</span>
                </span>
                <span className="canal__seta" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const ANO = new Date().getFullYear()

export function Rodape() {
  const { t, mudo, alternarMudo } = usePreferencias()
  return (
    <footer className="rodape">
      <div className="container rodape__inner">
        <Triangulos className="rodape__tri" />
        <p>
          © {ANO} {config.nome}. {t.rodape.direitos}
        </p>
        <button type="button" className="rodape__som" onClick={alternarMudo} aria-pressed={!mudo}>
          <Icone.som mudo={mudo} className="rodape__som-icone" />
          {mudo ? t.rodape.somDesligado : t.rodape.somLigado}
        </button>
      </div>
    </footer>
  )
}

export function BotaoFlutuante() {
  const { t, linkWhatsapp } = usePreferencias()
  return (
    <a className="flutuante" href={linkWhatsapp} target="_blank" rel="noreferrer" aria-label={t.flutuante}>
      <Icone.whatsapp className="flutuante__icone" />
    </a>
  )
}
