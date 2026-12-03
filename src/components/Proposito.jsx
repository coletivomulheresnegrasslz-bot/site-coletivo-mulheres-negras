import { Link } from 'react-router-dom'
import { prefetchRoute } from '../routeLoaders'
import nossoPropositoImg from '../assets/proposito/Nossoproposito.png'
import './Proposito.css'

/**
 * Componente "Nosso Propósito" (Seção #quem-somos)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Características:
 * - Layout Editorial com fundo claro (#F8F1E5)
 * - Lado Esquerdo: Tag NOSSO PROPÓSITO em laranja com detalhe cultural, título com hierarquia exata, dois parágrafos e CTA institucional
 * - Lado Direito: Fotografia editorial ampla (Nossoproposito.png) com curva orgânica e detalhe amarelo sutil
 */
export default function Proposito() {
  return (
    <section id="nosso-proposito" className="cmn-proposito" aria-label="Nosso Propósito">
      <div className="cmn-proposito__container">
        {/* Lado Esquerdo - Textos & Hierarquia Editorial */}
        <div className="cmn-proposito__content">
          {/* Identificação de Seção com Detalhe Cultural */}
          <div className="cmn-proposito__badge-wrapper">
            <span className="cmn-proposito__badge">NOSSO PROPÓSITO</span>
            <svg
              className="cmn-proposito__badge-wave"
              width="42"
              height="10"
              viewBox="0 0 42 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 5C4.5 1 7.5 1 11 5C14.5 9 17.5 9 21 5C24.5 1 27.5 1 31 5C34.5 9 37.5 9 41 5"
                stroke="var(--cmn-orange, #E85D04)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Título Principal Editorial Fluido */}
          <h2 className="cmn-proposito__title">
            Mulheres negras que{' '}
            <span className="cmn-proposito__title-highlight">transformam</span> o território
          </h2>

          {/* Parágrafos Institucionais */}
          <div className="cmn-proposito__body">
            <p className="cmn-proposito__paragraph">
              O Coletivo Mulheres Negras da Periferia (Casa das Pretas) nasce em 2019, no
              Coroadinho, em São Luís - MA, com foco no fortalecimento e na emancipação de mulheres,
              crianças, adolescentes e jovens periféricos em situação de vulnerabilidades sociais.
            </p>

            <p className="cmn-proposito__paragraph">
              Organização ancestral e antirracista no Maranhão, atua por meio da cultura, educação,
              profissionalização, empreendedorismo e soberania alimentar, promovendo diversidade,
              inclusão e o fortalecimento do território.
            </p>
          </div>

          {/* CTA Editorial com Link do React Router */}
          <Link
            to="/nosso-proposito"
            className="cmn-proposito__cta"
            aria-label="Conheça nosso propósito institucional em página dedicada"
            onMouseEnter={() => prefetchRoute('/nosso-proposito')}
            onFocus={() => prefetchRoute('/nosso-proposito')}
          >
            <span>CONHEÇA NOSSO PROPÓSITO</span>
            <span className="cmn-proposito__cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Lado Direito - Imagem Ampla & Editorial */}
        <div className="cmn-proposito__media-col">
          <div className="cmn-proposito__image-frame">
            {/* Detalhe sutil amarelo institucional atrás da imagem */}
            <div className="cmn-proposito__image-accent" aria-hidden="true" />

            <img
              src={nossoPropositoImg}
              alt="Mulheres do Coletivo Mulheres Negras da Periferia reunidas na Casa das Pretas"
              className="cmn-proposito__image"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
