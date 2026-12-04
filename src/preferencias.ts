import { createContext, useContext } from 'react'
import type { Curso, Idioma, Textos } from './i18n/tipos'

export type ValorPreferencias = {
  idioma: Idioma
  curso: Curso
  t: Textos
  /** Preço do curso atual já formatado na moeda certa. */
  preco: string
  mudo: boolean
  linkWhatsapp: string
  linkEmail: string
  /** Muda o idioma dos textos. */
  setIdioma: (idioma: Idioma) => void
  /** Troca entre Inglês e Português e toca o "Hey, listen!". */
  alternarCurso: () => void
  alternarMudo: () => void
}

export const PreferenciasContext = createContext<ValorPreferencias | null>(null)

export function usePreferencias() {
  const valor = useContext(PreferenciasContext)
  if (!valor) throw new Error('usePreferencias precisa estar dentro de <PreferenciasProvider>')
  return valor
}
