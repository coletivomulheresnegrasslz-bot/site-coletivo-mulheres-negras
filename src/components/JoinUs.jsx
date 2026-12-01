import { useRef, useEffect, useState } from 'react'
import { Users, Handshake, MessageCircle, ArrowRight } from 'lucide-react'
import grafismoLateral from '../assets/fundoamareloreto.png'
import grafismoCanto from '../assets/fundo-amarelo.png'
import './JoinUs.css'

const CONTACT_WHATSAPP_URL = 'https://wa.me/5598970068832'
const CONTACT_EMAIL = 'coletivomulheresnegras10@gmail.com'

/**
 * 3 Caminhos de Participação - Chega Junto
 */
const PATHS_DATA = [
  {
    id: 'path-01',
    title: 'PARTICIPE',
    text: 'Conheça nossas ações e formas de participação.',
    Icon: Users,
    href: CONTACT_WHATSAPP_URL,
    external: true,
  },
  {
    id: 'path-02',
    title: 'SEJA PARCEIRO(A)',
    text: 'Construa projetos e iniciativas junto ao Coletivo.',
    Icon: Handshake,
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
  },
  {
    id: 'path-03',
    title: 'FALE COM A GENTE',
    text: 'Entre em contato para propor uma ação ou iniciar uma conversa.',
    Icon: MessageCircle,
    href: CONTACT_WHATSAPP_URL,
    external: true,
  },
]

/**
 * ============================================================
 * COMPONENTE CHEGA JUNTO (#chega-junto)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Composição editorial centralizada em 2 linhas:
 * - Fundo creme/off-white institucional
 * - Eyebrow centralizado "〰 CHEGA JUNTO"
 * - Título em 2 linhas:
 *     Linha 1: VEM COM A GENTE TRANSFORMAR (com "TRANSFORMAR" em laranja)
 *     Linha 2: O TERRITÓRIO. (centralizado)
 * - Subtítulo: "Existem muitas formas de caminhar junto." centralizado
 * - 3 ações horizontais compactas com divisórias verticais discretas
 * - Grafismos laterais discretos nas bordas
 * - Linha orgânica amarela na base de transição com o footer
 * ============================================================
 */
export default function JoinUs() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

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
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="chega-junto"
      ref={sectionRef}
      className={`cmn-join${isVisible ? ' cmn-join--visible' : ''}`}
      aria-label="Chega Junto - Formas de participação"
    >
      {/* Grafismo lateral esquerdo decorativo na borda externa */}
      <img
        src={grafismoLateral}
        alt=""
        aria-hidden="true"
        className="cmn-join__grafismo-left"
      />

      {/* Grafismo lateral direito decorativo na borda externa */}
      <img
        src={grafismoCanto}
        alt=""
        aria-hidden="true"
        className="cmn-join__grafismo-right"
      />

      {/* Container global compartilhado da Home */}
      <div className="cmn-join__container">
        {/* Bloco Superior: Eyebrow + Título em 2 Linhas + Subtítulo */}
        <div className="cmn-join__header">
          <div className="cmn-join__eyebrow">
            <span aria-hidden="true">〰</span>
            <span>CHEGA JUNTO</span>
          </div>

          <h2 className="cmn-join__title">
            <span className="cmn-join__title-line-1">
              VEM COM A GENTE{' '}
              <span className="cmn-join__title-highlight">TRANSFORMAR</span>
            </span>
            <span className="cmn-join__title-line-2">O TERRITÓRIO.</span>
          </h2>

          <p className="cmn-join__desc">
            Existem muitas formas de caminhar junto.
          </p>
        </div>

        {/* Grade das 3 Ações */}
        <div className="cmn-join__actions" role="list">
          {PATHS_DATA.map(({ id, title, text, Icon, href, external }) => (
            <a
              key={id}
              href={href}
              className="cmn-join__action-item"
              role="listitem"
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <div className="cmn-join__action-top">
                <Icon className="cmn-join__action-icon" size={32} aria-hidden="true" />
                <h3 className="cmn-join__action-title">{title}</h3>
              </div>
              <p className="cmn-join__action-text">{text}</p>
              <span className="cmn-join__action-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
