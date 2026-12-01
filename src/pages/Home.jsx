import Hero from '../components/Hero'
import Proposito from '../components/Proposito'
import Projects from '../components/Projects'
import Territory from '../components/Territory'
import Testimonials from '../components/Testimonials'
import News from '../components/News'
import Partners from '../components/Partners'
import JoinUs from '../components/JoinUs'
import Footer from '../components/Footer'

/**
 * Página Principal (Home) - Coletivo Mulheres Negras da Periferia
 * Renderiza a composição da One-Page:
 * - Hero
 * - Nosso Propósito
 * - Projetos
 * - Território
 * - Vozes do Território (Depoimentos da Comunidade)
 * - Notícias (Na Mídia)
 * - Chega Junto (Participação)
 * - Footer
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Proposito />
      <Projects />
      <Territory />
      <Testimonials />
      <News />
      <JoinUs />
      <Partners />
      <Footer />
    </main>
  )
}
