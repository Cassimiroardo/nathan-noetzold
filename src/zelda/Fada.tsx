import { useEffect, useRef, useState } from 'react'
import { EVENTO_FADA } from './som'

const podeSeguir = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Uma fadinha de luz que segue o cursor com um leve atraso.
 * Só aparece com mouse e sem "reduzir movimento"; em telas de toque fica escondida.
 */
export function Fada() {
  const ref = useRef<HTMLDivElement>(null)
  const [ativa] = useState(podeSeguir)
  const [brilhando, setBrilhando] = useState(false)

  useEffect(() => {
    if (!ativa) return
    const alvo = { x: window.innerWidth - 80, y: 120 }
    const pos = { ...alvo }
    let quadro = 0
    let visivel = false

    const mover = (e: PointerEvent) => {
      alvo.x = e.clientX + 18
      alvo.y = e.clientY - 22
      if (!visivel && ref.current) {
        visivel = true
        ref.current.style.opacity = '1'
      }
    }
    const sair = () => {
      visivel = false
      if (ref.current) ref.current.style.opacity = '0'
    }
    const animar = (tempo: number) => {
      pos.x += (alvo.x - pos.x) * 0.12
      pos.y += (alvo.y - pos.y) * 0.12
      const flutua = Math.sin(tempo / 260) * 4
      if (ref.current) ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y + flutua}px, 0)`
      quadro = requestAnimationFrame(animar)
    }

    window.addEventListener('pointermove', mover)
    document.documentElement.addEventListener('pointerleave', sair)
    quadro = requestAnimationFrame(animar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('pointermove', mover)
      document.documentElement.removeEventListener('pointerleave', sair)
    }
  }, [ativa])

  useEffect(() => {
    let tempo = 0
    const chamar = () => {
      setBrilhando(true)
      window.clearTimeout(tempo)
      tempo = window.setTimeout(() => setBrilhando(false), 900)
    }
    window.addEventListener(EVENTO_FADA, chamar)
    return () => {
      window.removeEventListener(EVENTO_FADA, chamar)
      window.clearTimeout(tempo)
    }
  }, [])

  if (!ativa) return null
  return (
    <div ref={ref} className={`fada${brilhando ? ' fada--brilho' : ''}`} aria-hidden="true">
      <span className="fada__asa fada__asa--e" />
      <span className="fada__asa fada__asa--d" />
      <span className="fada__luz" />
    </div>
  )
}
