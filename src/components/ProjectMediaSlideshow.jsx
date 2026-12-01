import { useState, useEffect, useRef, useMemo } from 'react'
import './ProjectMediaSlideshow.css'

/**
 * ProjectMediaSlideshow
 *
 * Exibição multimídia limpa e contínua para cards de projetos:
 * - 100% preenchido com object-fit: cover (sem barras, sem blur lateral, sem controles)
 * - Transição suave e silenciosa por fade (opacity 400ms)
 * - Enquadramento ajustável via object-position para vídeo e cada foto
 * - Ciclo automático: Vídeo -> Foto 1 (2.5s) -> Foto 2 (2.5s) -> Foto 3 (2.5s) -> Vídeo...
 * - Pausa automática fora da viewport via IntersectionObserver
 */
export default function ProjectMediaSlideshow({
  video,
  images = [],
  videoPosition = 'center 25%',
  imagePositions = [],
  interval = 2800,
  alt = 'Mídia do projeto',
}) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  // Monta lista de mídias com suas posições de enquadramento
  const mediaItems = useMemo(() => {
    const items = []
    if (video) {
      items.push({
        type: 'video',
        src: video,
        position: videoPosition || 'center 25%',
        id: 'video-0',
      })
    }
    if (images && images.length > 0) {
      images.forEach((img, idx) => {
        items.push({
          type: 'image',
          src: img,
          position: imagePositions[idx] || 'center 25%',
          id: `img-${idx + 1}`,
        })
      })
    }
    return items
  }, [video, images, videoPosition, imagePositions])

  // Preferência de redução de movimento
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  // Observa visibilidade na viewport
  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting)
        })
      },
      {
        root: null,
        threshold: 0.35,
      }
    )

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true)
          loadObserver.disconnect()
        }
      },
      { rootMargin: '320px 0px' }
    )

    observer.observe(element)
    loadObserver.observe(element)
    return () => {
      observer.disconnect()
      loadObserver.disconnect()
    }
  }, [])

  // Controle de reprodução do vídeo
  useEffect(() => {
    const vid = videoRef.current
    if (!vid || !shouldLoadVideo) return

    const isVideoActive = mediaItems[currentIndex]?.type === 'video'

    if (isVideoActive && isInView && !reducedMotion) {
      vid.currentTime = 0
      const playPromise = vid.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => { })
      }
    } else {
      vid.pause()
    }
  }, [currentIndex, isInView, shouldLoadVideo, reducedMotion, mediaItems])

  // Timer para avançar imagens após o intervalo configurado (~2800ms)
  useEffect(() => {
    if (reducedMotion || !isInView || mediaItems.length <= 1) return

    const currentMedia = mediaItems[currentIndex]
    if (currentMedia?.type === 'image') {
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % mediaItems.length)
      }, interval)

      return () => clearTimeout(timer)
    }
  }, [currentIndex, isInView, reducedMotion, mediaItems, interval])

  // Evento onEnded: avança para a próxima mídia
  const handleVideoEnded = () => {
    if (mediaItems.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % mediaItems.length)
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => { })
    }
  }

  if (mediaItems.length === 0) {
    return <div className="project-media project-media--empty" />
  }

  return (
    <div className="project-media" ref={containerRef} aria-label={alt}>
      {mediaItems.map((item, index) => {
        const isActive = index === currentIndex

        return (
          <div
            key={item.id || index}
            className={`project-media__item ${isActive ? 'project-media__item--active' : ''
              }`}
            aria-hidden={!isActive}
          >
            {item.type === 'video' ? (
              <video
                ref={videoRef}
                src={shouldLoadVideo ? item.src : undefined}
                muted
                playsInline
                preload="metadata"
                onEnded={handleVideoEnded}
                className="project-media__element project-media__element--video"
                style={{ objectPosition: item.position }}
                aria-hidden={!isActive}
                tabIndex={-1}
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
              />
            ) : (
              <img
                src={item.src}
                alt={alt}
                className="project-media__element project-media__element--image"
                style={{ objectPosition: item.position }}
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
