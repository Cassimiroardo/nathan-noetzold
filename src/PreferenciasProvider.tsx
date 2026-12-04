import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { cursos, linkEmail, linkWhatsapp } from './config'
import { preferenciasIniciais, salvarPreferencias } from './i18n/detectar'
import { locais, montarContexto, textos } from './i18n/textos'
import type { Curso, Idioma } from './i18n/tipos'
import { PreferenciasContext, type ValorPreferencias } from './preferencias'
import { chamarFada } from './zelda/som'

function formatarValidade(iso: string, locale: string): string | null {
  const data = new Date(`${iso}T23:59:59`)
  if (Number.isNaN(data.getTime()) || data.getTime() < Date.now()) return null
  return data.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}

export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [inicial] = useState(preferenciasIniciais)
  const [idioma, setIdioma] = useState<Idioma>(inicial.idioma)
  const [curso, setCurso] = useState<Curso>(inicial.curso)
  const [mudo, setMudo] = useState(inicial.mudo)

  const alternarCurso = useCallback(() => {
    setCurso((c) => (c === 'ingles' ? 'portugues' : 'ingles'))
    chamarFada(mudo)
  }, [mudo])

  const alternarMudo = useCallback(() => setMudo((m) => !m), [])

  const valor = useMemo<ValorPreferencias>(() => {
    const locale = locais[idioma]
    const dados = cursos[curso]
    const t = textos[idioma](montarContexto(idioma, curso, formatarValidade(dados.validade, locale)))
    const preco = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: dados.moeda,
      maximumFractionDigits: Number.isInteger(dados.preco) ? 0 : 2,
    }).format(dados.preco)

    return {
      idioma,
      curso,
      t,
      preco,
      mudo,
      linkWhatsapp: linkWhatsapp(t.contato.mensagemWhatsapp),
      linkEmail: linkEmail(t.contato.assuntoEmail),
      setIdioma,
      alternarCurso,
      alternarMudo,
    }
  }, [idioma, curso, mudo, alternarCurso, alternarMudo])

  useEffect(() => {
    salvarPreferencias({ idioma, curso, mudo })
  }, [idioma, curso, mudo])

  useEffect(() => {
    document.documentElement.lang = valor.t.locale
    document.title = valor.t.meta.titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', valor.t.meta.descricao)
  }, [valor.t])

  return <PreferenciasContext.Provider value={valor}>{children}</PreferenciasContext.Provider>
}
