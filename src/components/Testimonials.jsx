import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import mirimFoto1 from '../assets/projetos/tambor_de_crioulamirim/mirim1.jpg'
import cozinhaHeroImg from '../assets/projetos/cozinha-solidaria/cozinha1.jpg'
import './Testimonials.css'

/**
 * ============================================================
 * ESTRUTURA DE DADOS PREPARADA PARA SUPABASE
 * ============================================================
 * Tabela prevista no Supabase: `testimonials`
 * Campos:
 * - id: uuid / int (chave primária)
 * - name: text (nome do participante)
 * - role: text (ex: 'Mãe de educando', 'Colaboradora')
 * - project: text (ex: 'Tambor de Crioula Mirim', 'Cozinha Solidária')
 * - quote: text (depoimento autorizado)
 * - image_url: text (URL no Storage do Supabase)
 * - image_alt: text (descrição de acessibilidade)
 * - display_order: int (ordem de exibição)
 * - is_active: boolean (filtro de publicação)
 */
const TESTIMONIALS_DATA = [
  {
    id: 'depoimento-jaqueline-sousa',
    name: 'Jaqueline Sousa',
    role: 'Mãe de educando',
    project: 'Tambor de Crioula Mirim',
    quote:
      'Ver meus filhos participando dos projetos da Casa das Pretas é motivo de muito orgulho. Eles aprendem sobre nossa cultura, nossa ancestralidade e nossa história, além de desenvolverem mais confiança e novas formas de convivência.',
    image: mirimFoto1,
    imageAlt: 'Crianças participando da vivência no Tambor de Crioula Mirim na Casa das Pretas',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'depoimento-lucicleia-de-jesus',
    name: 'Lucicleia de Jesus',
    role: 'Colaboradora',
    project: 'Cozinha Solidária',
    quote:
      'É muito gratificante contribuir com a comunidade. Na Cozinha Solidária, a gente prepara os sopões e leva alimento para as famílias. Saber que o nosso trabalho chega a quem precisa faz toda a diferença.',
    image: cozinhaHeroImg,
    imageAlt: 'Mulheres e colaboradoras preparando refeições e sopão na Cozinha Solidária',
    display_order: 2,
    is_active: true,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  // Scroll reveal suave com IntersectionObserver
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const changeSlide = (newIndex) => {
    if (isAnimating || newIndex === currentIndex) return
    setIsAnimating(true)
    setCurrentIndex(newIndex)
    setTimeout(() => {
      setIsAnimating(false)
    }, 380)
  }

  const handlePrev = () => {
    const total = TESTIMONIALS_DATA.length
    const prev = (currentIndex - 1 + total) % total
    changeSlide(prev)
  }

  const handleNext = () => {
    const total = TESTIMONIALS_DATA.length
    const next = (currentIndex + 1) % total
    changeSlide(next)
  }

  const current = TESTIMONIALS_DATA[currentIndex]

  return (
    <section
      id="vozes-do-territorio"
      ref={sectionRef}
      className={`cmn-vozes ${isVisible ? 'cmn-vozes--visible' : ''}`}
      aria-label="Vozes do Território"
      aria-roledescription="carousel"
    >
      <div className="cmn-vozes__container">
        {/* ============================================================
            COLUNA ESQUERDA: NARRATIVA & DEPOIMENTO
            ============================================================ */}
        <div className="cmn-vozes__col-content">
          {/* Cabeçalho da Seção */}
          <div className="cmn-vozes__header-block">
            <div className="cmn-vozes__eyebrow">
              <svg
                className="cmn-vozes__wave"
                width="28"
                height="7"
                viewBox="0 0 28 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1 3.5C3.5 1 6 1 8.5 3.5C11 6 13.5 6 16 3.5C18.5 1 21 1 23.5 3.5C25 5 26 5.5 27 5.5"
                  stroke="var(--cmn-orange, #E85D04)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>VOZES DO TERRITÓRIO</span>
            </div>

            <h2 className="cmn-vozes__title">
              Histórias que<br />
              nascem daqui.
            </h2>
          </div>

          {/* Área de Depoimento */}
          <div
            className={`cmn-vozes__quote-block ${isAnimating ? 'cmn-vozes__quote-block--animating' : ''
              }`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Depoimento ${currentIndex + 1} de ${TESTIMONIALS_DATA.length}`}
          >
            <blockquote className="cmn-vozes__quote-text">
              “{current.quote.replace(/^[“"']|[”"']$/g, '').trim()}”
            </blockquote>

            {/* Identificação da Pessoa e Vínculo */}
            <div className="cmn-vozes__author-info">
              <strong className="cmn-vozes__author-name">{current.name}</strong>
              <span className="cmn-vozes__author-role">
                {current.role && current.project
                  ? `${current.role} • ${current.project}`
                  : current.role || current.project}
              </span>
            </div>
          </div>

          {/* Controles de Navegação (Desktop & Mobile) */}
          <div className="cmn-vozes__controls">
            {/* Indicadores de Paginação (Dots) */}
            <div className="cmn-vozes__dots" role="tablist" aria-label="Selecione um depoimento">
              {TESTIMONIALS_DATA.map((item, index) => {
                const isActive = index === currentIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ir para depoimento ${index + 1}`}
                    className={`cmn-vozes__dot ${isActive ? 'cmn-vozes__dot--active' : ''}`}
                    onClick={() => changeSlide(index)}
                  />
                )
              })}
            </div>

            {/* Botões de Avançar e Voltar */}
            <div className="cmn-vozes__arrows" aria-label="Controles do carrossel">
              <button
                type="button"
                className="cmn-vozes__arrow-btn"
                aria-label="Depoimento anterior"
                onClick={handlePrev}
                title="Depoimento anterior"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="cmn-vozes__arrow-btn"
                aria-label="Próximo depoimento"
                onClick={handleNext}
                title="Próximo depoimento"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================
            COLUNA DIREITA: FOTOGRAFIA EDITORIAL
            ============================================================ */}
        <div className="cmn-vozes__col-media">
          <div
            className={`cmn-vozes__image-frame ${isAnimating ? 'cmn-vozes__image-frame--animating' : ''
              }`}
          >
            <div className="cmn-vozes__image-accent" aria-hidden="true" />
            <img
              src={current.image}
              alt={current.imageAlt}
              className="cmn-vozes__image"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
