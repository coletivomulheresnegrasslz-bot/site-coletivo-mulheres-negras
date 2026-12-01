import { useRef, useEffect, useState } from 'react'
import ProjectMediaSlideshow from './ProjectMediaSlideshow'

/**
 * Componente ProjectCard
 * Layout clean e compacto: Vídeo limpo no topo (aspect-ratio 16/10) e conteúdo textual abaixo.
 * No desktop: Vídeo inicia no hover e pausa ao sair.
 * No mobile: Reproduz suavemente apenas quando estiver visível no centro da viewport.
 */
export default function ProjectCard({ project, onProjectClick }) {
  const videoRef = useRef(null)
  const cardRef = useRef(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const hasSlideshow = Boolean(project.images && project.images.length > 0)

  // Só solicita metadados do vídeo quando o card se aproxima da viewport (evita baixar 6 vídeos no F5)
  useEffect(() => {
    if (hasSlideshow || shouldLoadVideo) return
    const card = cardRef.current
    if (!card) return

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true)
          loadObserver.disconnect()
        }
      },
      { rootMargin: '320px 0px' }
    )

    loadObserver.observe(card)
    return () => loadObserver.disconnect()
  }, [hasSlideshow, shouldLoadVideo])

  useEffect(() => {
    if (hasSlideshow || !shouldLoadVideo) return

    const video = videoRef.current
    const card = cardRef.current
    if (!video || !card) return

    // Respeita preferência por redução de movimento
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const isMobile = window.innerWidth <= 768

    if (isMobile) {
      const handleIntersection = (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const playPromise = video.play()
            if (playPromise !== undefined) {
              playPromise.catch(() => { })
            }
          } else {
            video.pause()
          }
        })
      }

      const observer = new IntersectionObserver(handleIntersection, {
        root: null,
        threshold: 0.6,
      })

      observer.observe(card)
      return () => {
        observer.disconnect()
        if (video) video.pause()
      }
    }
  }, [hasSlideshow, shouldLoadVideo])

  // Desktop Hover Controls (apenas para cards com vídeo único sem slideshow)
  const handleMouseEnter = () => {
    if (hasSlideshow) return
    if (!shouldLoadVideo) setShouldLoadVideo(true)
    const video = videoRef.current
    if (!video || window.innerWidth <= 768) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => { })
    }
  }

  const handleMouseLeave = () => {
    if (hasSlideshow) return
    const video = videoRef.current
    if (!video || window.innerWidth <= 768) return
    video.pause()
  }

  const handleClick = (e) => {
    e.preventDefault()
    if (onProjectClick) {
      onProjectClick(project)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (onProjectClick) {
        onProjectClick(project)
      }
    }
  }

  return (
    <article
      ref={cardRef}
      className={`cmn-project-card cmn-project-card--${project.slug}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Projeto: ${project.title} - ${project.category}`}
    >
      {/* Topo do Card: Área de Mídia */}
      <div className="cmn-project-card__media-wrap">
        {hasSlideshow ? (
          <ProjectMediaSlideshow
            video={project.video}
            images={project.images}
            videoPosition={project.videoPosition}
            imagePositions={project.imagePositions}
            alt={`Projeto: ${project.title}`}
          />
        ) : (
          <video
            ref={videoRef}
            src={shouldLoadVideo ? project.video : undefined}
            muted
            loop
            playsInline
            preload="metadata"
            className="cmn-project-card__video"
            style={{ objectPosition: project.videoPosition || 'center center' }}
            aria-hidden="true"
            tabIndex={-1}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          />
        )}
      </div>

      {/* Base do Card: Conteúdo Textual com leitura organizada */}
      <div className="cmn-project-card__body">
        <span className="cmn-project-card__category">{project.category}</span>
        <h3 className="cmn-project-card__title">{project.title}</h3>
        <p className="cmn-project-card__description">{project.description}</p>

        <div className="cmn-project-card__cta">
          <span className="cmn-project-card__cta-text">Conheça o projeto</span>
          <span className="cmn-project-card__cta-arrow" aria-hidden="true">→</span>
        </div>
      </div>
    </article>
  )
}
