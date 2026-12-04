export type Idioma = 'pt' | 'en'
export type Curso = 'ingles' | 'portugues'

export const IDIOMAS: Idioma[] = ['pt', 'en']
export const CURSOS: Curso[] = ['ingles', 'portugues']

type Item = { titulo: string; texto: string }

/** Valores que mudam conforme o curso e entram nos textos. */
export type Contexto = {
  curso: Curso
  /** Língua ensinada, em minúsculas no meio da frase ("inglês", "English"). */
  alvo: string
  /** Língua ensinada, no começo da frase ("Inglês", "English"). */
  Alvo: string
  /** Língua de apoio, a materna do aluno ("português", "Portuguese"). */
  apoio: string
  Apoio: string
  /** Data de validade do preço já formatada, ou null se já passou. */
  validade: string | null
}

export interface Textos {
  locale: string
  meta: { titulo: string; descricao: string }
  nav: { sobre: string; aulas: string; valor: string; comecar: string; duvidas: string; contato: string }
  seletores: {
    curso: string
    cursos: Record<Curso, string>
    cursosCurto: Record<Curso, string>
    idioma: string
    idiomas: Record<Idioma, string>
    heyListen: string
  }
  hero: {
    pre: string
    publico: string
    subtitulo: string
    cta: string
    secundario: string
    selos: string[]
    fotoAlt: string
  }
  sobre: {
    rotulo: string
    titulo: string
    paragrafos: string[]
    destaques: { valor: string; legenda: string }[]
  }
  aulas: { rotulo: string; titulo: string; intro: string; cards: Item[] }
  recebe: { rotulo: string; titulo: string; intro: string; itens: Item[] }
  valor: {
    rotulo: string
    titulo: string
    porAula: string
    garantia: string | null
    itens: string[]
    cta: string
  }
  politicas: { rotulo: string; titulo: string; itens: Item[] }
  comecar: { rotulo: string; titulo: string; intro: string; passos: Item[]; cta: string }
  duvidas: { rotulo: string; titulo: string; itens: { pergunta: string; resposta: string }[] }
  contato: {
    rotulo: string
    titulo: string
    texto: string
    easter: string
    mensagemWhatsapp: string
    assuntoEmail: string
  }
  rodape: { direitos: string; somLigado: string; somDesligado: string }
  flutuante: string
}
