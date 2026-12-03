import { useRef, useEffect, useMemo, useState } from 'react'
import {
  fetchActivePartners,
  mergePartnersWithLocal,
} from '../lib/partnersPublicService'
import './Partners.css'

// Logos otimizadas com fundo transparente a partir de src/assets/parceiros
import fundacaoLemann from '../assets/parceiros/web/fundacao-lemann.webp'
import fundacaoTide from '../assets/parceiros/web/fundacao-tide-setubal.webp'
import imaginableFutures from '../assets/parceiros/web/imaginable-futures.webp'
import labdesCidade from '../assets/parceiros/web/labdes-cidade.webp'
import maosSolidarias from '../assets/parceiros/web/maos-solidarias.webp'
import mstLogo from '../assets/parceiros/web/mst.webp'
import perifaConnection from '../assets/parceiros/web/perifa-connection.webp'

/**
 * Lista de apoiadores e parceiros com altura óptica calibrada individualmente
 * para equilíbrio visual contínuo na faixa editorial aberta.
 */
const PARTNERS = [
  {
    id: 'imaginable-futures',
    name: 'Imaginable Futures',
    label: 'Imaginable Futures',
    logo: imaginableFutures,
    height: 54,
  },
  {
    id: 'maos-solidarias',
    name: 'Mãos Solidárias',
    label: 'Mãos Solidárias',
    logo: maosSolidarias,
    height: 54,
  },
  {
    id: 'labdes-cidade',
    name: 'Labdes Cidade',
    label: 'Labdes Cidade',
    logo: labdesCidade,
    height: 66,
  },
  {
    id: 'mst',
    name: 'MST - Movimento dos Trabalhadores Rurais Sem Terra',
    label: 'MST',
    logo: mstLogo,
    height: 124,
  },
  {
    id: 'fundacao-lemann',
    name: 'Fundação Lemann',
    label: 'Fundação Lemann',
    logo: fundacaoLemann,
    height: 58,
  },
  {
    id: 'fundacao-tide',
    name: 'Fundação Tide Setubal',
    label: 'Fundação Tide Setubal',
    logo: fundacaoTide,
    height: 54,
  },
  {
    id: 'perifa-connection',
    name: 'Perifa Connection',
    label: 'Perifa Connection',
    logo: perifaConnection,
    height: 36,
  },
]

function PartnerTrackGroup({ partners, hidden = false, onRemoteImageError }) {
  return (
    <ul className="cmn-partners__group" aria-hidden={hidden || undefined}>
      {partners.map((partner) => {
        const content = (
          <>
            <img
              src={partner.logo}
              alt={hidden ? '' : `Logo ${partner.name}`}
              className="cmn-partners__logo"
              decoding="async"
              draggable="false"
              onError={
                partner.fromSupabase
                  ? () => onRemoteImageError?.(partner.id)
                  : undefined
              }
            />
            <span className="cmn-partners__caption" aria-hidden="true">
              {partner.label}
            </span>
          </>
        )

        return (
          <li key={hidden ? `${partner.id}-dup` : partner.id} className="cmn-partners__slot">
            {partner.websiteUrl ? (
              <a
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={hidden ? -1 : undefined}
                aria-label={hidden ? undefined : `Visitar site de ${partner.name}`}
                className="cmn-partners__logo-wrap cmn-partners__logo-wrap--link"
                style={{ '--logo-h': `${partner.height}px` }}
              >
                {content}
              </a>
            ) : (
              <div
                className="cmn-partners__logo-wrap"
                style={{ '--logo-h': `${partner.height}px` }}
              >
                {content}
              </div>
            )}
            <span className="cmn-partners__diamond" aria-hidden="true" />
          </li>
        )
      })}
    </ul>
  )
}

/**
 * ============================================================
 * COMPONENTE APOIADORES E PARCEIROS (#parceiros)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Faixa editorial aberta (sem caixa) com carrossel contínuo de logos
 * transparentes calibradas opticamente, separadores geométricos e pausa no hover.
 * Mantém os 7 parceiros locais e acrescenta novos registros ativos do Supabase.
 * ============================================================
 */
export default function Partners() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [remotePartners, setRemotePartners] = useState([])
  const [failedRemoteIds, setFailedRemoteIds] = useState({})

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true)
        })
      },
      { threshold: 0.01 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let active = true

    fetchActivePartners()
      .then((result) => {
        if (!active || result.status !== 'ok') return
        setRemotePartners(result.items)
      })
      .catch((err) => {
        console.warn(
          'Não foi possível carregar novos parceiros do Supabase, mantendo os parceiros locais:',
          err
        )
      })

    return () => {
      active = false
    }
  }, [])

  const partners = useMemo(() => {
    const validRemote = remotePartners.filter((item) => !failedRemoteIds[item.id])
    return mergePartnersWithLocal(PARTNERS, validRemote)
  }, [remotePartners, failedRemoteIds])

  const handleRemoteImageError = (partnerId) => {
    setFailedRemoteIds((prev) =>
      prev[partnerId] ? prev : { ...prev, [partnerId]: true }
    )
  }

  return (
    <section
      id="parceiros"
      ref={sectionRef}
      className={`cmn-partners${isVisible ? ' cmn-partners--visible' : ''}`}
      aria-label="Apoiadores e parceiros"
    >
      <div className="cmn-partners__container">
        <header className="cmn-partners__header">
          <div className="cmn-partners__ornament" aria-hidden="true">
            <span className="cmn-partners__ornament-line" />
            <svg
              className="cmn-partners__ornament-wave"
              width="28"
              height="10"
              viewBox="0 0 28 10"
              fill="none"
            >
              <path
                d="M1 5C4.5 1 8.5 1 12 5C15.5 9 19.5 9 23 5C24.5 3.3 25.8 2.5 27 2.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="cmn-partners__ornament-line" />
          </div>

          <h2 className="cmn-partners__title">
            APOIADORES E <span className="cmn-partners__title-accent">PARCEIROS</span>
          </h2>

          <p className="cmn-partners__desc">
            Organizações que acreditam e fortalecem o trabalho das mulheres negras do território.
          </p>
        </header>

        <div className="cmn-partners__marquee">
          <div className="cmn-partners__track">
            <PartnerTrackGroup
              partners={partners}
              onRemoteImageError={handleRemoteImageError}
            />
            <PartnerTrackGroup
              partners={partners}
              hidden
              onRemoteImageError={handleRemoteImageError}
            />
          </div>
        </div>
      </div>

      {/* Linha amarela orgânica de transição na base da seção (antes do footer) */}
      <svg
        className="cmn-partners__wave-divider"
        viewBox="0 0 1440 6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 3C240 6 480 0 720 3C960 6 1200 0 1440 3V6H0V3Z"
          fill="var(--cmn-yellow-main, #F2B705)"
        />
      </svg>
    </section>
  )
}
