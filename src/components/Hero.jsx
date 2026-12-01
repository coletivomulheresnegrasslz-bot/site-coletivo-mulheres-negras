import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import './Hero.css'

/**
 * Componente Hero / Primeira Seção do Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Características:
 * - Background com vídeo institucional (home.mp4) e overlay lateral suave
 * - O lado direito preserva as cores vibrantes originais do vídeo
 * - Tipografia editorial natural e proporcional (Montserrat)
 * - Palavra "TRANSFORMAÇÃO" em destaque com amarelo artesanal (#F2B705)
 * - Botões com cantos levemente arredondados (estilo editorial e cultural)
 * - Transição orgânica inferior em off-white (#F8F1E5)
 */
export default function Hero() {
  return (
    <section id="inicio" className="cmn-hero" aria-label="Apresentação Institucional">
      {/* Background de Vídeo Institucional com Overlay Suave Lateral */}
      <div className="cmn-hero__video-wrapper" aria-hidden="true">
        <video
          className="cmn-hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/home-poster.webp"
          disablePictureInPicture
          tabIndex={-1}
        >
          <source src="/home-mobile.mp4" type="video/mp4" media="(max-width: 900px)" />
          <source src="/home.mp4" type="video/mp4" />
          Seu navegador não suporta reprodução de vídeo HTML5.
        </video>
        {/* Overlay Lateral Quente e Leve */}
        <div className="cmn-hero__overlay" />
      </div>

      {/* Conteúdo Principal Sobreposto */}
      <div className="cmn-hero__container">
        <div className="cmn-hero__content">
          {/* Título de Impacto Editorial */}
          <h1 className="cmn-hero__title">
            <span className="cmn-hero__title-line">Ancestralidade,</span>
            <span className="cmn-hero__title-line">Resistência e</span>
            <span className="cmn-hero__title-highlight">Transformação</span>
          </h1>

          {/* Subtítulo / Descrição de Propósito */}
          <p className="cmn-hero__description">
            Do Coroadinho, mulheres negras transformam o território por meio da cultura,
            da memória, do cuidado e da luta por direitos.
          </p>

          {/* Grupo de Ações / CTAs Editoriais */}
          <div className="cmn-hero__actions">
            <Link
              to="/nosso-proposito"
              className="cmn-btn cmn-btn--primary"
              aria-label="Conheça a história do Coletivo Mulheres Negras"
              onMouseEnter={() => prefetchRoute('/nosso-proposito')}
              onFocus={() => prefetchRoute('/nosso-proposito')}
            >
              <span>Conheça Nossa História</span>
              <ArrowRight className="cmn-btn__icon" aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="cmn-btn cmn-btn--secondary"
              aria-label="Assista ao vídeo institucional"
            >
              <Play className="cmn-btn__play-icon" aria-hidden="true" />
              <span>Assista ao Vídeo</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
