import type { Curso, Idioma } from './tipos'

const CHAVE = 'nathan:preferencias'

type Preferencias = { idioma: Idioma; curso: Curso; mudo: boolean }

const ehIdioma = (v: unknown): v is Idioma => v === 'pt' || v === 'en'

function lerCurso(v: string | null | undefined): Curso | null {
  if (v === 'ingles' || v === 'english') return 'ingles'
  if (v === 'portugues' || v === 'portuguese') return 'portugues'
  return null
}

/** Primeiro idioma preferido do navegador: português vira 'pt', qualquer outro vira 'en'. */
export function idiomaDoDispositivo(): Idioma {
  const lista = navigator.languages?.length ? navigator.languages : [navigator.language]
  return (lista[0] ?? '').toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

function lerSalvo(): Partial<Preferencias> {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Preferencias>
  } catch {
    return {}
  }
}

/**
 * Ordem de prioridade: parâmetro na URL (?lang=en&curso=ingles), depois o que o
 * visitante escolheu antes, depois o idioma do dispositivo. Quem fala português
 * cai nas aulas de Inglês; os demais, nas aulas de Português.
 */
export function preferenciasIniciais(): Preferencias {
  const url = new URLSearchParams(location.search)
  const salvo = lerSalvo()
  const dispositivo = idiomaDoDispositivo()

  const langUrl = url.get('lang')
  const idioma = ehIdioma(langUrl) ? langUrl : ehIdioma(salvo.idioma) ? salvo.idioma : dispositivo
  const curso =
    lerCurso(url.get('curso')) ??
    lerCurso(salvo.curso) ??
    (dispositivo === 'pt' ? 'ingles' : 'portugues')

  return { idioma, curso, mudo: salvo.mudo === true }
}

export function salvarPreferencias(p: Preferencias) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p))
  } catch {
    // Navegação privada ou armazenamento bloqueado: segue sem salvar.
  }
}
