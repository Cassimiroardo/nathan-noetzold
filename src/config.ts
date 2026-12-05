import type { Curso } from './i18n/tipos'

// Edite aqui os dados do Nathan. Preço, moeda, validade e contatos ficam só neste arquivo.
export const config = {
  nome: 'Nathan Noetzold',
  // Só números: país (55) + DDD + número.
  whatsapp: '5551991272985',
  whatsappExibicao: '+55 (51) 9 9127-2985',
  email: 'natenoetzold@gmail.com',
  instagram: 'extermi_n4te',
  // Link de incorporação do vídeo da aula demonstrativa (ex.: https://www.youtube.com/embed/ID).
  // Enquanto estiver vazio, o site mostra um espaço reservado.
  videoAula: '',
}

type DadosCurso = {
  /** Valor de uma aula de 50 minutos. */
  preco: number
  /** Código ISO da moeda (BRL, AUD...). */
  moeda: string
  /** Data (AAAA-MM-DD) até quando o valor é garantido. Quando passa, a frase some do site. */
  validade: string
}

export const cursos: Record<Curso, DadosCurso> = {
  // Aulas de Inglês para quem fala português
  ingles: { preco: 110, moeda: 'BRL', validade: '2026-08-31' },
  // Aulas de Português para estrangeiros
  portugues: { preco: 39, moeda: 'AUD', validade: '2026-11-30' },
}

export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`

export const linkEmail = (assunto: string) =>
  `mailto:${config.email}?subject=${encodeURIComponent(assunto)}`

export const linkInstagram = `https://instagram.com/${config.instagram}`
