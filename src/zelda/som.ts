const URL_SOM = `${import.meta.env.BASE_URL}sons/hey-listen.mp3`

let audio: HTMLAudioElement | null = null

/** Evento que faz a fada brilhar e mostrar o balão "Hey, listen!". */
export const EVENTO_FADA = 'fada:chamar'

/** Toca o "Hey, listen!" (se o som estiver ligado) e avisa a fada. */
export function chamarFada(mudo: boolean) {
  window.dispatchEvent(new Event(EVENTO_FADA))
  if (mudo) return
  audio ??= new Audio(URL_SOM)
  audio.volume = 0.45
  audio.currentTime = 0
  // Alguns navegadores recusam tocar; o site funciona igual sem o som.
  audio.play().catch(() => {})
}
