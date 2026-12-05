// Sprite do "Old Man" (pixel art), desenhado como SVG para ficar nítido em qualquer tamanho.
// Cada letra é um pixel: p = pele, o = olhos/boca, v = vermelho, b = branco, espaço = transparente.
const PIXELS = [
  '     pppppp      ',
  '     pbppbp      ',
  '    ppoppopp     ',
  '    ppoppopp     ',
  '    vbppppbv     ',
  '   vbbbbbbbbv    ',
  '  vvbboooobbvv   ',
  ' vvbbvbbbbvbbvv  ',
  'pvvbvvbbbbvvbvvp ',
  'pvvvvvbbbbvvvvvp ',
  'pvvv vvbbvv vvvp ',
  ' vvv vvvvvv vvv  ',
  ' vvv vvvvvv vvv  ',
  '  v vvvvvvvv v   ',
  '    vvvvvvvv     ',
  '   vvppvvppvv    ',
]

const CORES: Record<string, string> = {
  p: '#ffb74d',
  o: '#212121',
  v: '#dd2c00',
  b: '#ffffff',
}

// Junta pixels vizinhos da mesma cor numa linha para gerar menos retângulos.
const RETANGULOS = PIXELS.flatMap((linha, y) => {
  const rets: { x: number; y: number; w: number; cor: string }[] = []
  for (let x = 0; x < linha.length; x++) {
    const c = linha[x]
    if (c === ' ') continue
    const ultimo = rets.at(-1)
    if (ultimo && ultimo.cor === CORES[c] && ultimo.x + ultimo.w === x) ultimo.w++
    else rets.push({ x, y, w: 1, cor: CORES[c] })
  }
  return rets
})

export function Velho({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 17 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {RETANGULOS.map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.cor} />
      ))}
    </svg>
  )
}
