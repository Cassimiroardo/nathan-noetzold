import type { Contexto, Curso, Idioma, Textos } from './tipos'

const nomes: Record<Idioma, Record<Curso, string>> = {
  pt: { ingles: 'inglês', portugues: 'português' },
  en: { ingles: 'English', portugues: 'Portuguese' },
} 

const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export const locais: Record<Idioma, string> = { pt: 'pt-BR', en: 'en-US' }

export function montarContexto(idioma: Idioma, curso: Curso, validade: string | null): Contexto {
  const outro: Curso = curso === 'ingles' ? 'portugues' : 'ingles'
  const alvo = nomes[idioma][curso]
  const apoio = nomes[idioma][outro]
  return { curso, alvo, Alvo: maiuscula(alvo), apoio, Apoio: maiuscula(apoio), validade }
}

const pt = (c: Contexto): Textos => ({
  locale: 'pt-BR',
  meta: {
    titulo: `Aulas de ${c.Alvo} online | Nathan Noetzold`,
    descricao: `Aulas particulares de ${c.alvo} online com Nathan Noetzold, professor licenciado com mais de 10 anos de experiência. Aulas de 50 minutos, sem contrato.`,
  },
  nav: {
    sobre: 'Professor',
    aulas: 'Aulas',
    valor: 'Valores',
    comecar: 'Como começar',
    duvidas: 'Dúvidas',
    contato: 'Contato',
  },
  seletores: {
    curso: 'Escolha o curso',
    cursos: { ingles: 'Aulas de Inglês', portugues: 'Aulas de Português' },
    cursosCurto: { ingles: 'Inglês', portugues: 'Português' },
    idioma: 'Idioma do site',
    idiomas: { pt: 'Português', en: 'English' },
    heyListen: 'Hey, listen!',
  },
  hero: {
    pre: `Aulas particulares de ${c.alvo}`,
    publico:
      c.curso === 'ingles'
        ? 'Para quem fala português e quer aprender inglês'
        : 'Para estrangeiros que querem aprender português',
    subtitulo: `Aprenda ${c.alvo} usando a língua desde a primeira aula, com um professor licenciado e mais de 10 anos de experiência.`,
    cta: 'Marcar uma conversa',
    secundario: 'Como funcionam as aulas',
    selos: ['Aulas de 50 min', '100% online', '+10 anos de experiência'],
    fotoAlt: 'Foto do professor Nathan Noetzold usando fones de ouvido',
  },
  sobre: {
    rotulo: 'Sobre o professor',
    titulo: 'Prazer, eu sou o Nathan.',
    paragrafos: [
      'Sou licenciado em Letras Português e Inglês pela Universidade do Vale do Rio dos Sinos (Unisinos) e atuo como professor de línguas adicionais há mais de 10 anos.',
      'Uso uma abordagem comunicativa, sempre relacionada às suas vivências, para desenvolver competências que você vai usar em situações reais.',
    ],
    video: { legenda: 'Aula demonstrativa', emBreve: 'Vídeo em breve' },
  },
  aulas: {
    rotulo: 'Sobre as aulas',
    titulo: 'Aprender usando a língua de verdade',
    intro:
      'As aulas são focadas em aquisição e aprendizagem de línguas: sempre teremos atividades para praticar vocabulário e estruturas em diferentes contextos.',
    cards: [
      {
        titulo: `${c.Alvo} desde a primeira aula`,
        texto: `Vamos falar em ${c.alvo} desde o primeiro encontro. A prática vem antes do medo de errar.`,
      },
      {
        titulo: 'Gramática com propósito',
        texto: 'Os conceitos gramaticais são sistematizados e exercitados, sempre a serviço da comunicação.',
      },
      {
        titulo: 'Ligado à sua vida',
        texto: 'Os temas partem das suas vivências e objetivos, para você usar o que aprendeu no dia a dia.',
      },
      {
        titulo: `${c.Apoio} só como apoio`,
        texto: `Usar o ${c.apoio} não é proibido, mas sempre vamos tentar mantê-lo como um recurso secundário de comunicação.`,
      },
    ],
  },
  recebe: {
    rotulo: 'O que está incluso',
    titulo: 'Tudo o que vem com cada aula',
    intro: 'Além da aula, você tem acesso a tudo isso sem nenhum custo adicional.',
    itens: [
      {
        titulo: 'Aula ao vivo no Teams',
        texto:
          '50 minutos via Microsoft Teams. No computador, não precisa instalar nada (mas o app funciona melhor). No celular, é preciso baixar o app.',
      },
      {
        titulo: 'Quadro no OneNote',
        texto: 'O que escrevemos durante a aula fica no Microsoft OneNote, organizado para você revisar.',
      },
      {
        titulo: 'Gravação da aula',
        texto: 'Assista de novo quando quiser para fixar o conteúdo.',
      },
      {
        titulo: 'Exercícios para casa',
        texto: 'Atividades para praticar entre uma aula e outra.',
      },
    ],
  },
  valor: {
    rotulo: 'Duração e pagamento',
    titulo: 'Simples, sem contrato',
    porAula: 'por aula de 50 minutos',
    garantia: c.validade ? `Valor garantido para quem começar até ${c.validade}.` : null,
    itens: [
      'Não há aula experimental, mas você só paga a primeira aula se decidir continuar e marcar a segunda. Se não for o que você procura, não há cobrança.',
      'A partir da segunda aula, o pagamento é feito antecipadamente, via PIX ou Wise.',
      'Pague por semana ou por mês, como preferir.',
      'Reajustes acontecem uma vez por ano, no mês seguinte ao que você começou.',
    ],
    cta: 'Quero começar',
  },
  politicas: {
    rotulo: 'Faltas, remarcações e férias',
    titulo: 'Imprevistos acontecem',
    itens: [
      {
        titulo: 'Aviso de 12 horas',
        texto:
          'Precisa faltar ou remarcar? Não há cobrança se avisar com pelo menos 12h de antecedência. Com menos tempo, a aula é cobrada, porque não dá para oferecer o horário a outro aluno.',
      },
      {
        titulo: 'Se o imprevisto for meu',
        texto:
          'Se eu precisar cancelar ou remarcar com menos de 12h de antecedência, você recebe o desconto de uma aula no fim do mês.',
      },
      {
        titulo: 'Férias sem custo',
        texto:
          'Não há contrato de longo prazo: em férias ou afastamentos você não paga nada. Só peço que me avise o quanto antes para eu reorganizar os horários.',
      },
    ],
  },
  comecar: {
    rotulo: 'Ficou interessado?',
    titulo: 'Sua jornada começa aqui',
    intro: 'Antes de qualquer coisa, marcamos uma conversa rápida para eu entender por onde começar.',
    passos: [
      { titulo: 'Me chame', texto: 'Mande uma mensagem pelo WhatsApp, e-mail ou Instagram.' },
      {
        titulo: 'Reunião inicial de ~30 min',
        texto: `Conversamos sobre seus objetivos com o ${c.alvo}, combinamos sua rotina de estudos e fazemos uma conversa curta na língua-alvo. Não se preocupe: é só para eu saber por onde começar.`,
      },
      {
        titulo: 'Primeira aula',
        texto: 'Começamos as aulas. E a primeira só é cobrada se você decidir continuar.',
      },
    ],
  },
  duvidas: {
    rotulo: 'Dúvidas',
    titulo: 'Perguntas frequentes',
    itens: [
      {
        pergunta: 'Tem aula experimental?',
        resposta:
          'Não, mas você só paga a primeira aula se decidir continuar e marcar a segunda. Se não gostar, não paga nada.',
      },
      {
        pergunta: 'Preciso instalar algum programa?',
        resposta:
          'No computador, o Microsoft Teams funciona sem instalar nada, embora o app seja recomendado. No celular, é preciso baixar o app do Teams.',
      },
      {
        pergunta: 'Como funciona o pagamento?',
        resposta: 'Via PIX ou Wise, antecipado a partir da segunda aula, por semana ou por mês.',
      },
      {
        pergunta: 'E se eu precisar faltar?',
        resposta: 'Avise com pelo menos 12h de antecedência e não há cobrança. Com menos tempo, a aula é cobrada.',
      },
      {
        pergunta: 'Posso pausar as aulas?',
        resposta:
          'Sim. Não há contrato de longo prazo, então em férias ou afastamentos você não paga nada. É só avisar com antecedência.',
      },
      {
        pergunta: 'Como sei qual é o meu nível?',
        resposta:
          'Na reunião inicial fazemos uma conversa curta na língua-alvo. Ela serve só para eu saber por onde começar.',
      },
    ],
  },
  contato: {
    rotulo: 'Contato',
    titulo: 'Vamos conversar?',
    texto: 'Me chame pelo canal que preferir para marcarmos a reunião inicial.',
    mensagemWhatsapp: `Olá, Nathan! Vi seu site e tenho interesse nas aulas de ${c.alvo}.`,
    assuntoEmail: `Aulas de ${c.alvo}`,
  },
  rodape: {
    direitos: 'Aulas particulares de línguas adicionais.',
    somLigado: 'Som ligado',
    somDesligado: 'Som desligado',
  },
  flutuante: 'Falar no WhatsApp',
})

const en = (c: Contexto): Textos => ({
  locale: 'en-US',
  meta: {
    titulo: `${c.Alvo} lessons online | Nathan Noetzold`,
    descricao: `Private online ${c.alvo} lessons with Nathan Noetzold, a qualified teacher with over 10 years of experience. 50-minute lessons, no long-term contract.`,
  },
  nav: {
    sobre: 'Teacher',
    aulas: 'Lessons',
    valor: 'Pricing',
    comecar: 'Get started',
    duvidas: 'FAQ',
    contato: 'Contact',
  },
  seletores: {
    curso: 'Choose a course',
    cursos: { ingles: 'English lessons', portugues: 'Portuguese lessons' },
    cursosCurto: { ingles: 'English', portugues: 'Portuguese' },
    idioma: 'Site language',
    idiomas: { pt: 'Português', en: 'English' },
    heyListen: 'Hey, listen!',
  },
  hero: {
    pre: `Private ${c.alvo} lessons`,
    publico:
      c.curso === 'ingles'
        ? 'For Portuguese speakers learning English'
        : 'For non-native speakers learning Portuguese',
    subtitulo: `Learn ${c.alvo} by using it from the very first lesson, with a qualified teacher who has over 10 years of experience.`,
    cta: 'Book a chat',
    secundario: 'How the lessons work',
    selos: ['50-minute lessons', '100% online', '10+ years of experience'],
    fotoAlt: 'Photo of teacher Nathan Noetzold wearing headphones',
  },
  sobre: {
    rotulo: 'The teacher',
    titulo: "Hi, I'm Nathan.",
    paragrafos: [
      'I hold a degree in Portuguese and English Language and Literature from the University of Vale do Rio dos Sinos (Unisinos), and I have been teaching second languages for over 10 years.',
      "I use a communicative approach that is always connected to the student's experiences, aiming to develop practical communication skills for real-life situations.",
    ],
    video: { legenda: 'Sample lesson', emBreve: 'Video coming soon' },
  },
  aulas: {
    rotulo: 'The lessons',
    titulo: 'Learn by actually using the language',
    intro:
      'The lessons focus on language acquisition and learning, which means we will always practice vocabulary and structures in different contexts.',
    cards: [
      {
        titulo: `${c.Alvo} from day one`,
        texto: `We will speak ${c.alvo} from the very first lesson. Practice comes before the fear of making mistakes.`,
      },
      {
        titulo: 'Grammar with a purpose',
        texto: 'Grammar concepts are systematized and practiced, always in service of communication.',
      },
      {
        titulo: 'Connected to your life',
        texto: 'Topics come from your own experiences and goals, so you can use what you learn every day.',
      },
      {
        titulo: `${c.Apoio} only as support`,
        texto: `Speaking ${c.apoio} is not prohibited at all, but we will always try to keep it as a secondary communication resource.`,
      },
    ],
  },
  recebe: {
    rotulo: "What's included",
    titulo: 'Everything that comes with each lesson',
    intro: 'Besides the lesson itself, you get all of this at no extra cost.',
    itens: [
      {
        titulo: 'Live lesson on Teams',
        texto:
          "50 minutes on Microsoft Teams. On a computer you don't need to install anything (though the app works better). On a phone, the app is required.",
      },
      {
        titulo: 'OneNote lesson board',
        texto: 'Everything we write during the lesson stays in Microsoft OneNote, organized for you to review.',
      },
      {
        titulo: 'Lesson recording',
        texto: 'Watch it again whenever you want to reinforce what you learned.',
      },
      {
        titulo: 'Homework exercises',
        texto: 'Activities to practice between lessons.',
      },
    ],
  },
  valor: {
    rotulo: 'Duration and payment',
    titulo: 'Simple, no contract',
    porAula: 'per 50-minute lesson',
    garantia: c.validade ? `Rate guaranteed for students who start by ${c.validade}.` : null,
    itens: [
      "There is no trial lesson, but you only pay for the first lesson if you decide to continue and book a second one. If it's not what you're looking for, there's no charge.",
      'From the second lesson on, payment is made in advance via PIX or Wise.',
      'Pay weekly or monthly, whichever you prefer.',
      'Rates are adjusted once a year, in the month after you started.',
    ],
    cta: "I'm ready to start",
  },
  politicas: {
    rotulo: 'Rescheduling, cancellations and breaks',
    titulo: 'Life happens',
    itens: [
      {
        titulo: '12-hour notice',
        texto:
          "Need to miss or reschedule a lesson? There's no charge with at least 12 hours' notice. Otherwise the lesson is charged, as there isn't enough time to offer the slot to another student.",
      },
      {
        titulo: 'If it happens on my side',
        texto:
          "If I need to cancel or reschedule with less than 12 hours' notice, you get a discount equivalent to one lesson at the end of the month.",
      },
      {
        titulo: 'Breaks cost nothing',
        texto:
          "There's no long-term contract: during vacations or breaks you don't pay anything. I only ask you to let me know as soon as possible so I can plan the schedule.",
      },
    ],
  },
  comecar: {
    rotulo: 'Are you interested?',
    titulo: 'Your journey starts here',
    intro: 'Before anything else, we schedule a short meeting so I know where we should start.',
    passos: [
      { titulo: 'Get in touch', texto: 'Send me a message on WhatsApp, e-mail or Instagram.' },
      {
        titulo: '~30-minute meeting',
        texto: `We talk about your goals with ${c.alvo}, plan your study routine and have a brief conversation in the target language. Don't worry: it's just to help me decide where to start.`,
      },
      {
        titulo: 'First lesson',
        texto: 'We start the lessons. And you only pay for the first one if you decide to continue.',
      },
    ],
  },
  duvidas: {
    rotulo: 'FAQ',
    titulo: 'Frequently asked questions',
    itens: [
      {
        pergunta: 'Is there a trial lesson?',
        resposta:
          "No, but you only pay for the first lesson if you decide to continue and book a second one. If you don't like it, you pay nothing.",
      },
      {
        pergunta: 'Do I need to install anything?',
        resposta:
          "On a computer, Microsoft Teams works without installing anything, although the app is recommended. On a phone, you'll need the Teams app.",
      },
      {
        pergunta: 'How does payment work?',
        resposta: 'Via PIX or Wise, in advance from the second lesson on, weekly or monthly.',
      },
      {
        pergunta: 'What if I need to miss a lesson?',
        resposta:
          "Let me know at least 12 hours in advance and there's no charge. With less notice, the lesson is charged.",
      },
      {
        pergunta: 'Can I take a break?',
        resposta:
          "Yes. There's no long-term contract, so you pay nothing during vacations or breaks. Just let me know in advance.",
      },
      {
        pergunta: 'How do I know my level?',
        resposta:
          'In the first meeting we have a brief conversation in the target language. It only helps me decide where to start.',
      },
    ],
  },
  contato: {
    rotulo: 'Contact',
    titulo: "Let's talk?",
    texto: 'Reach out on whichever channel you prefer to book the first meeting.',
    mensagemWhatsapp: `Hi Nathan! I saw your website and I'm interested in ${c.alvo} lessons.`,
    assuntoEmail: `${c.Alvo} lessons`,
  },
  rodape: {
    direitos: 'Private second language lessons.',
    somLigado: 'Sound on',
    somDesligado: 'Sound off',
  },
  flutuante: 'Chat on WhatsApp',
})

// Campos que não são exibidos como texto corrido na página.
const SEM_AJUSTE = new Set(['locale', 'mensagemWhatsapp', 'assuntoEmail'])

/** Une as duas últimas palavras com espaço inquebrável, para nenhuma linha terminar com uma palavra sozinha. */
function semViuvas<T>(valor: T, chave = ''): T {
  if (typeof valor === 'string') {
    if (SEM_AJUSTE.has(chave) || valor.trim().split(/\s+/).length < 4) return valor
    return valor.replace(/ (\S+)$/, '\u00a0$1') as T
  }
  if (Array.isArray(valor)) return valor.map((v) => semViuvas(v, chave)) as T
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(
      Object.entries(valor).map(([k, v]) => [k, semViuvas(v, k)]),
    ) as T
  }
  return valor
}

export const textos: Record<Idioma, (c: Contexto) => Textos> = {
  pt: (c) => semViuvas(pt(c)),
  en: (c) => semViuvas(en(c)),
}
