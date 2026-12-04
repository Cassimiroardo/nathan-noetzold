// Ícones desenhados para este site. As referências a Zelda são formas simples
// e genéricas (gema, coração, triângulos, baú), sem arte original do jogo.

type Props = { className?: string; titulo?: string }

const a11y = (titulo?: string) =>
  titulo ? { role: 'img' as const, 'aria-label': titulo } : { 'aria-hidden': true as const }

export function Rupia({ className, titulo }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 40" {...a11y(titulo)}>
      <path d="M12 1 23 10v20L12 39 1 30V10z" fill="#2f9e5b" />
      <path d="M12 1 23 10 17 13H7L1 10z" fill="#5fd38a" />
      <path d="M7 13h10v14H7z" fill="#41b56e" />
      <path d="M1 30 7 27h10l6 3-11 9z" fill="#1f7a43" />
      <path d="M12 1 23 10v20L12 39 1 30V10z" fill="none" stroke="#14532d" strokeWidth="1.2" />
    </svg>
  )
}

export function Coracao({ className, titulo }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 22" {...a11y(titulo)}>
      <path
        d="M12 21 2.6 11.7A5.6 5.6 0 0 1 12 4.2a5.6 5.6 0 0 1 9.4 7.5z"
        fill="#d64545"
        stroke="#7f1d1d"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M6.2 6.6a2.6 2.6 0 0 1 2.6-.8" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function Triangulos({ className, titulo }: Props) {
  return (
    <svg className={className} viewBox="0 0 40 35" {...a11y(titulo)}>
      <g fill="#c9a227" stroke="#8a6d12" strokeWidth=".8" strokeLinejoin="round">
        <path d="M20 1 29.5 17.5h-19z" />
        <path d="M10.5 17.5 20 34H1z" />
        <path d="M29.5 17.5 39 34H20z" />
      </g>
    </svg>
  )
}

export function Bau({ className, titulo }: Props) {
  return (
    <svg className={className} viewBox="0 0 32 28" {...a11y(titulo)}>
      <path d="M3 12h26v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#8b5a2b" stroke="#4a2e12" strokeWidth="1.4" />
      <path d="M3 12V9a8 8 0 0 1 8-8h10a8 8 0 0 1 8 8v3z" fill="#a86c34" stroke="#4a2e12" strokeWidth="1.4" />
      <path d="M3 12h26" stroke="#c9a227" strokeWidth="2.4" />
      <path d="M9 1.6V27M23 1.6V27" stroke="#c9a227" strokeWidth="1.6" />
      <rect x="13" y="10" width="6" height="7" rx="1.2" fill="#e5c54a" stroke="#4a2e12" strokeWidth="1.2" />
    </svg>
  )
}

/** Pequena fada parada (usada em títulos e no hero). */
export function FadaIcone({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 32 24" aria-hidden="true">
      <ellipse cx="9" cy="9" rx="8" ry="5" fill="#cfefff" opacity=".7" transform="rotate(-25 9 9)" />
      <ellipse cx="23" cy="9" rx="8" ry="5" fill="#cfefff" opacity=".7" transform="rotate(25 23 9)" />
      <circle cx="16" cy="14" r="9" fill="#9fdcff" opacity=".35" />
      <circle cx="16" cy="14" r="4.5" fill="#f2fbff" />
    </svg>
  )
}

// Ícones de interface

const linha = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

// Objeto de componentes: só afeta o fast refresh deste arquivo no dev.
// oxlint-disable-next-line react/only-export-components
export const Icone = {
  whatsapp: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z"
      />
    </svg>
  ),
  email: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  instagram: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  ),
  video: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <rect x="2.5" y="6" width="13" height="12" rx="2" />
      <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
    </svg>
  ),
  quadro: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M8 20l4-4 4 4M7 8h6M7 11h9" />
    </svg>
  ),
  gravacao: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor" />
    </svg>
  ),
  lapis: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <path d="M4 20l1-4L16 5l3 3L8 19z" />
      <path d="m14 7 3 3" />
    </svg>
  ),
  check: ({ className }: Props) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  ),
  som: ({ className, mudo }: Props & { mudo: boolean }) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...linha}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      {mudo ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />}
    </svg>
  ),
}
