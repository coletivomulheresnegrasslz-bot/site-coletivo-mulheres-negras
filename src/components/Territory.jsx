import { useRef, useEffect, useState, lazy, Suspense } from 'react'
import { TERRITORY_POINTS } from './territoryData'
import './Territory.css'

// Carrega o Leaflet sob demanda apenas quando o usuário se aproxima da seção
const TerritoryMap = lazy(() => import('./TerritoryMap'))

/**
 * ============================================================
 * COMPONENTE TERRITÓRIO (#territorio)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Faixa editorial compacta e horizontal:
 * [TEXTO]  [MAPA CARTOGRÁFICO]  [LEGENDA / REDE]
 * ============================================================
 */
export default function Territory() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [shouldLoadMap, setShouldLoadMap] = useState(false)
  const [activePointId, setActivePointId] = useState(null)

  // Scroll reveal suave + carregamento antecipado do mapa apenas próximo da viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.12 }
    )

    const mapObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true)
          mapObserver.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )

    revealObserver.observe(el)
    mapObserver.observe(el)
    return () => {
      revealObserver.disconnect()
      mapObserver.disconnect()
    }
  }, [])

  const handleCtaClick = (e) => {
    e.preventDefault()
    setShouldLoadMap(true)
    // Seleciona a sede da Casa das Pretas como ponto ativo
    setActivePointId('casa-das-pretas')
    const mapEl = document.getElementById('mapa-territorio')
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="territorio"
      ref={sectionRef}
      className={`cmn-territorio ${isVisible ? 'cmn-territorio--visible' : ''}`}
      aria-label="Nosso Território"
    >
      <div className="cmn-territorio__container">
        {/* ============================================================
            1. COLUNA ESQUERDA: TEXTO EDITORIAL & CTA
            ============================================================ */}
        <div className="cmn-territorio__col-text">
          {/* Eyebrow com Grafismo Ondulado */}
          <div className="cmn-territorio__eyebrow">
            <svg
              className="cmn-territorio__wave"
              width="24"
              height="6"
              viewBox="0 0 28 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 3C3.5 0.8 6 0.8 8.5 3C11 5.2 13.5 5.2 16 3C18.5 0.8 21 0.8 23.5 3C25 4.3 26 5 27 5"
                stroke="var(--cmn-orange, #E85D04)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>NOSSO TERRITÓRIO</span>
          </div>

          {/* Título Editorial Compacto */}
          <h2 className="cmn-territorio__title">
            Nosso território,<br />
            <span className="cmn-territorio__title-highlight">nossa raiz.</span>
          </h2>

          {/* Parágrafo Narrativo */}
          <p className="cmn-territorio__desc">
            O Coroadinho é o coração do nosso trabalho. É onde estamos, com quem caminhamos e para quem seguimos lutando.
          </p>

          {/* Botão de Ação Editorial Discreto */}
          <a
            href="#mapa-territorio"
            onClick={handleCtaClick}
            className="cmn-territorio__cta"
            aria-label="Conheça o território do Coroadinho"
          >
            <span>CONHEÇA O TERRITÓRIO</span>
            <span className="cmn-territorio__cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>

        {/* ============================================================
            2. COLUNA CENTRAL: MAPA CARTOGRÁFICO EDITORIAL
            ============================================================ */}
        <div className="cmn-territorio__col-map">
          {shouldLoadMap ? (
            <Suspense fallback={<div id="mapa-territorio" className="cmn-territory-map" aria-hidden="true" />}>
              <TerritoryMap
                activeId={activePointId}
                onSelectPoint={(id) => setActivePointId(id)}
              />
            </Suspense>
          ) : (
            <div id="mapa-territorio" className="cmn-territory-map" aria-hidden="true" />
          )}
        </div>

        {/* ============================================================
            3. COLUNA DIREITA: LEGENDA / REDE DO TERRITÓRIO
            ============================================================ */}
        <div className="cmn-territorio__col-legend">
          <div className="cmn-territorio__legend-header">
            <h3 className="cmn-territorio__legend-title">NOSSA REDE</h3>
            <span className="cmn-territorio__legend-sub">Pontos no território</span>
          </div>

          <ul className="cmn-territorio__legend-list" role="list">
            {TERRITORY_POINTS.map((pt) => {
              const isActive = activePointId === pt.id
              return (
                <li key={pt.id} className="cmn-territorio__legend-item">
                  <button
                    type="button"
                    className={`cmn-territorio__legend-btn ${isActive ? 'cmn-territorio__legend-btn--active' : ''}`}
                    onClick={() => {
                      setShouldLoadMap(true)
                      setActivePointId(pt.id)
                    }}
                    title={`Ver ${pt.name} no mapa`}
                    aria-label={`Ponto: ${pt.name}, categoria: ${pt.category}`}
                  >
                    <span
                      className="cmn-territorio__legend-dot"
                      style={{ backgroundColor: pt.color }}
                      aria-hidden="true"
                    />
                    <div className="cmn-territorio__legend-info">
                      <span className="cmn-territorio__legend-name">{pt.name}</span>
                      <span className="cmn-territorio__legend-cat">{pt.category}</span>
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
