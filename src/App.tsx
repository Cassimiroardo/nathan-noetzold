import { Header } from './components/Header'
import { Hero } from './components/Hero'
import {
  Aulas,
  BotaoFlutuante,
  Comecar,
  Contato,
  Duvidas,
  Politicas,
  Recebe,
  Rodape,
  Sobre,
  Valor,
} from './components/Secoes'
import { Fada } from './zelda/Fada'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Aulas />
        <Recebe />
        <Valor />
        <Politicas />
        <Comecar />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <BotaoFlutuante />
      <Fada />
    </>
  )
}
