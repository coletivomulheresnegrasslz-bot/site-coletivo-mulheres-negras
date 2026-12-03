import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import './Hero.css'

/**
 * Componente Hero / Primeira Seção do Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Características:
 * - Background com vídeo institucional (home.mp4 / home-mobile.mp4) em autoplay silencioso
 * - Poster estático imediato por baixo do vídeo, eliminando o botão nativo de play no iOS
 *   (inclusive em Modo Pouca Energia) e garantindo transição suave assim que o vídeo inicia
 * - Tipografia editorial natural e proporcional (Montserrat)
 * - Palavra "TRANSFORMAÇÃO" em destaque com amarelo artesanal (#F2B705)
 */
export default function Hero() {
  const videoRef = useRef(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoSrc] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
      ? '/home-mobile.mp4'
      : '/home.mp4'
  )

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    // Garante atributos nativos exigidos pelo Safari iOS para autoplay inline mudo
    video.defaultMuted = true
    video.muted = true
    video.playsInline = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')

    const attemptPlay = () => {
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Em Modo Pouca Energia do iOS o navegador pode segurar o autoplay até o primeiro toque
        })
      }
    }

    attemptPlay()

    const handleCanPlay = () => {
      if (video.paused) attemptPlay()
    }

    const handleFirstInteraction = () => {
      if (video.paused) attemptPlay()
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && video.paused) {
        attemptPlay()
      }
    }

    video.addEventListener('canplay', handleCanPlay)
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true })
    window.addEventListener('pointerdown', handleFirstInteraction, { once: true, passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      window.removeEventListener('touchstart', handleFirstInteraction)
      window.removeEventListener('pointerdown', handleFirstInteraction)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [videoSrc])

  return (
    <section id="inicio" className="cmn-hero" aria-label="Apresentação Institucional">
      {/* Background de Vídeo Institucional com Poster Imediato e Overlay Suave Lateral */}
      <div className="cmn-hero__video-wrapper" aria-hidden="true">
        <img
          src="/home-poster.webp"
          alt=""
          className="cmn-hero__poster"
          fetchPriority="high"
          decoding="async"
        />
        <video
          ref={videoRef}
          className={`cmn-hero__video${isVideoPlaying ? ' cmn-hero__video--playing' : ''}`}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          onPlaying={() => setIsVideoPlaying(true)}
          onPause={() => {
            if (videoRef.current && !videoRef.current.ended) {
              setIsVideoPlaying(false)
            }
          }}
        />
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
            No Coroadinho, em São Luís (MA), o Coletivo Mulheres Negras da Periferia transforma
            o território por meio da cultura, da memória, do cuidado e da luta por direitos.
          </p>

          {/* Grupo de Ações / CTAs Editoriais */}
          <div className="cmn-hero__actions">
            <Link
              to="/nosso-proposito"
              className="cmn-btn cmn-btn--primary"
              aria-label="Conheça a história do Coletivo Mulheres Negras da Periferia"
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
