import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, User } from 'lucide-react'
import {
  DEFAULT_TEAM_PHOTO_POSITION,
  fetchActiveTeamMembers,
} from '../lib/teamPublicService'
import Footer from '../components/Footer'
import nossoPropositoImg from '../assets/proposito/Nossoproposito.png'
import antesCasaImg from '../assets/projetos/sub-pagina-nossoproposito/antes-casadaspretas.JPG'
import depoisCasaImg from '../assets/projetos/sub-pagina-nossoproposito/depois-casadaspretas.JPG'
import logoCasaDasPretas from '../assets/logocasadaspretas.png'
import fotoLeticia from '../assets/Equipe-de-Trabalho/LETICIA-PRESIDENTE.jpg'
import fotoJuliana from '../assets/Equipe-de-Trabalho/JULIANA-VICE-PRESIDENTE.jpg'
import fotoMeirivania from '../assets/Equipe-de-Trabalho/MEIRIVANIA- CORDENAÇÃO.jpg'
import fotoIngrid from '../assets/Equipe-de-Trabalho/PROJETOS-INGRID.jpg'
import fotoJessica from '../assets/Equipe-de-Trabalho/JESSICA-RH.jpg'
import fotoLarissa from '../assets/Equipe-de-Trabalho/Larissa Cortez - captação de recursos.jpg'
import fotoJoaoVictor from '../assets/Equipe-de-Trabalho/joao-victor-mendonça-mobilizador-territorial.jpg'
import fotoMarise from '../assets/Equipe-de-Trabalho/Marise Travassos - OPERACIONAL.jpg'
import fotoSara from '../assets/Equipe-de-Trabalho/Sara Emilly Costa Sousa - OPERACIONAL.jpg'
import './NossoProposito.css'

const FALLBACK_TEAM_MEMBERS = [
  {
    id: 'flavia-leticia',
    nucleo: 'Núcleo Diretor',
    role: 'Presidente',
    name: 'Flávia Letícia Vieira dos Santos',
    photo: fotoLeticia,
    objectPosition: '56% 14%',
  },
  {
    id: 'kassia-julianna',
    nucleo: 'Núcleo Diretor',
    role: 'Vice-presidente',
    name: 'Kassia Julianna Costa Vieira',
    photo: fotoJuliana,
    objectPosition: '62% 16%',
  },
  {
    id: 'meirivania-correia',
    nucleo: 'Núcleo Diretor',
    role: 'Coordenação Administrativo-financeiro',
    name: 'Meirivania Sá Correia',
    photo: fotoMeirivania,
    objectPosition: '54% 16%',
  },
  {
    id: 'ingrid-maria',
    nucleo: 'Núcleo Gestor',
    role: 'Coordenação de Projetos',
    name: 'Ingrid Maria Mota Souza',
    photo: fotoIngrid,
    objectPosition: '54% 10%',
  },
  {
    id: 'jessica-vitoria',
    nucleo: 'Núcleo Gestor',
    role: 'Coordenação Recursos Humanos',
    name: 'Jéssica Vitória Sousa Souza',
    photo: fotoJessica,
    objectPosition: '55% 8%',
  },
  {
    id: 'larissa-cortez',
    nucleo: 'Núcleo Gestor',
    role: 'Captação de Recursos',
    name: 'Larissa Cortez',
    photo: fotoLarissa,
    objectPosition: '61% 10%',
  },
  {
    id: 'joao-victor-mendonca',
    nucleo: 'Núcleo Operacional',
    role: 'Mobilizador Territorial',
    name: 'João Victor Mendonça',
    photo: fotoJoaoVictor,
    objectPosition: '56% 14%',
  },
  {
    id: 'marise-travassos',
    nucleo: 'Núcleo Operacional',
    role: 'Operacional',
    name: 'Marise Travassos',
    photo: fotoMarise,
    objectPosition: '53% 14%',
  },
  {
    id: 'sara-emilly',
    nucleo: 'Núcleo Operacional',
    role: 'Operacional',
    name: 'Sara Emilly Costa Sousa',
    photo: fotoSara,
    objectPosition: '60% 10%',
  },
]

function normalizePersonName(value) {
  if (typeof value !== 'string') return ''
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const LOCAL_TEAM_PHOTO_BY_NAME = [
  { keywords: ['flavia', 'leticia'], photo: fotoLeticia },
  { keywords: ['juliana'], photo: fotoJuliana },
  { keywords: ['julianna'], photo: fotoJuliana },
  { keywords: ['meirivania'], photo: fotoMeirivania },
  { keywords: ['ingrid'], photo: fotoIngrid },
  { keywords: ['jessica'], photo: fotoJessica },
  { keywords: ['larissa'], photo: fotoLarissa },
  { keywords: ['joao', 'victor'], photo: fotoJoaoVictor },
  { keywords: ['marise'], photo: fotoMarise },
  { keywords: ['sara', 'emilly'], photo: fotoSara },
]

function resolveLocalTeamPhoto(member) {
  const normalized = normalizePersonName(member?.name)
  if (!normalized) return null

  const match = LOCAL_TEAM_PHOTO_BY_NAME.find((entry) =>
    entry.keywords.every((keyword) => normalized.includes(keyword))
  )

  return match ? match.photo : null
}

function getVisibleTeamCards() {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth <= 600) return 1
  if (window.innerWidth <= 960) return 2
  return 3
}

/**
 * Página Institucional: Nosso Propósito (/nosso-proposito)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Estrutura Editorial Contínua:
 * 1. Hero Interno ("Tudo começa com quem somos.")
 * 2. Nossa História ("Do Coroadinho para transformar realidades.")
 * 3. A Transformação da Casa das Pretas (Antes → Depois com imagens completas)
 * 4. Equipe de Trabalho (Carrossel - Núcleo Diretor & Núcleo Gestor)
 * 5. Nossos Valores (01 a 04 conectados editorialmente)
 * 6. Frase de Destaque ("Nosso maior ato de bem viver..." - Ju do Coroadinho)
 * 7. Missão & Visão
 * 8. Como Atuamos (Dados numéricos em faixa editorial + Temas)
 * 9. Nossos Eixos (01 a 05 em lista editorial)
 * 10. CTA Final Discreto para Projetos (/#projetos)
 */
export default function NossoProposito() {
  const [casaVisible, setCasaVisible] = useState(false)
  const [teamMembers, setTeamMembers] = useState(FALLBACK_TEAM_MEMBERS)
  const [failedTeamPhotos, setFailedTeamPhotos] = useState({})
  const [teamIndex, setTeamIndex] = useState(0)
  const [visibleTeamCards, setVisibleTeamCards] = useState(getVisibleTeamCards)
  const casaRef = useRef(null)
  const teamTouchStartX = useRef(null)

  useEffect(() => {
    document.title = 'Nosso Propósito • Coletivo Mulheres Negras da Periferia'
  }, [])

  useEffect(() => {
    let active = true

    fetchActiveTeamMembers()
      .then((result) => {
        if (!active || result.status !== 'ok') return
        const nextMaxIndex = Math.max(0, result.items.length - getVisibleTeamCards())
        setTeamMembers(result.items)
        setTeamIndex((prev) => Math.min(prev, nextMaxIndex))
      })
      .catch((err) => {
        console.warn(
          'Não foi possível carregar a equipe do Supabase, mantendo fallback local:',
          err
        )
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const nextVisible = getVisibleTeamCards()
      const nextMaxIndex = Math.max(0, teamMembers.length - nextVisible)
      setVisibleTeamCards(nextVisible)
      setTeamIndex((prev) => Math.min(prev, nextMaxIndex))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [teamMembers.length])

  const maxTeamIndex = Math.max(0, teamMembers.length - visibleTeamCards)
  const safeTeamIndex = Math.min(teamIndex, maxTeamIndex)
  const shouldCenterTeamTrack =
    teamMembers.length > 0 && teamMembers.length < visibleTeamCards

  const handlePrevTeam = () => {
    if (maxTeamIndex === 0) return
    setTeamIndex(safeTeamIndex === 0 ? maxTeamIndex : safeTeamIndex - 1)
  }

  const handleNextTeam = () => {
    if (maxTeamIndex === 0) return
    setTeamIndex(safeTeamIndex >= maxTeamIndex ? 0 : safeTeamIndex + 1)
  }

  const handleTeamTouchStart = (e) => {
    teamTouchStartX.current = e.touches[0].clientX
  }

  const handleTeamTouchEnd = (e) => {
    if (teamTouchStartX.current === null) return
    const deltaX = teamTouchStartX.current - e.changedTouches[0].clientX
    teamTouchStartX.current = null
    if (maxTeamIndex === 0) return
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) handleNextTeam()
      else handlePrevTeam()
    }
  }

  // Reveal suave da seção Antes/Depois ao rolar a página
  useEffect(() => {
    const el = casaRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCasaVisible(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="cmn-page-proposito">
      {/* ============================================================
          1. HERO INTERNO
          ============================================================ */}
      <section className="cmn-prop-hero" aria-label="Apresentação institucional">
        <div className="cmn-prop-hero__bg-accent" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-prop-hero__content">
            {/* Eyebrow */}
            <div className="cmn-prop-hero__eyebrow">
              <span>NOSSO PROPÓSITO</span>
              <svg
                className="cmn-prop-hero__wave"
                width="34"
                height="8"
                viewBox="0 0 34 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1 4C4.5 1 7.5 1 11 4C14.5 7 17.5 7 21 4C24.5 1 27.5 1 31 4C32.5 5.5 33 6.5 33 6.5"
                  stroke="var(--cmn-orange, #E85D04)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Título Principal */}
            <h1 className="cmn-prop-hero__title">
              Tudo começa com<br />
              <span className="cmn-prop-hero__title-highlight">quem somos.</span>
            </h1>

            {/* Descrição Narrativa */}
            <p className="cmn-prop-hero__desc">
              Nascemos no Coroadinho, em São Luís, com o compromisso de fortalecer mulheres,
              crianças e juventudes negras das periferias por meio da cultura, da educação,
              da autonomia e da construção coletiva.
            </p>

            {/* Grafismo Ancestral */}
            <div className="cmn-prop-hero__graphic" aria-hidden="true">
              <span className="cmn-prop-hero__graphic-dot" />
              <span className="cmn-prop-hero__graphic-line" />
              <span className="cmn-prop-hero__graphic-dot cmn-prop-hero__graphic-dot--orange" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. NOSSA HISTÓRIA
          ============================================================ */}
      <section className="cmn-prop-historia" aria-label="Nossa História">
        <div className="cmn-institutional-container">
          <div className="cmn-prop-historia__grid">
            <div className="cmn-prop-historia__content">
              <div className="cmn-prop-section-badge">NOSSA HISTÓRIA</div>
              <h2 className="cmn-prop-historia__title">
                Do Coroadinho para transformar realidades.
              </h2>
              <div className="cmn-prop-historia__text-block">
                <p>
                  O Coletivo surge em 2019, no Coroadinho, em São Luís-MA, com foco no
                  fortalecimento e emancipação de mulheres, crianças, adolescentes e jovens
                  periféricos em situação de vulnerabilidades sociais.
                </p>
                <p>
                  É um coletivo ancestral e antirracista, atuante nos eixos de cultura, educação,
                  profissionalização, empreendedorismo e soberania alimentar, promovendo
                  diversidade, inclusão e o fortalecimento do território.
                </p>
              </div>
            </div>

            <div className="cmn-prop-historia__media">
              <div className="cmn-prop-historia__image-frame">
                <div className="cmn-prop-historia__image-glow" aria-hidden="true" />
                <img
                  src={nossoPropositoImg}
                  alt="Integrantes do Coletivo Mulheres Negras da Periferia reunidas na Casa das Pretas"
                  className="cmn-prop-historia__image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. NOVA SEÇÃO: A TRANSFORMAÇÃO DA CASA DAS PRETAS (ANTES → DEPOIS)
          ============================================================ */}
      <section
        ref={casaRef}
        className={`cmn-prop-casa ${casaVisible ? 'cmn-prop-casa--visible' : ''}`}
        aria-label="A Transformação da Casa das Pretas"
      >
        <div className="cmn-institutional-container">
          <div className="cmn-prop-casa__header">
            <div className="cmn-prop-casa__brand">
              <img
                src={logoCasaDasPretas}
                alt="Logo Casa das Pretas"
                className="cmn-prop-casa__logo"
              />
            </div>
            <div className="cmn-prop-section-badge">NOSSA CASA 〰</div>
            <h2 className="cmn-prop-casa__title">
              Um espaço que também carrega nossa história.
            </h2>
            <div className="cmn-prop-casa__text-block">
              <p className="cmn-prop-casa__desc">
                A Casa das Pretas é território de encontro, cuidado, formação, cultura e construção
                coletiva no Coroadinho. Mais do que um espaço físico, ela nasce como um lugar de
                fortalecimento comunitário, onde mulheres, jovens, crianças e famílias encontram
                oportunidades para aprender, criar, compartilhar saberes e construir novos caminhos.
              </p>
              <p className="cmn-prop-casa__desc">
                Ao longo de sua trajetória, a Casa se tornou ponto de referência para iniciativas de
                educação, memória, cultura, soberania alimentar, autonomia e geração de renda. É também
                onde diferentes projetos do Coletivo se encontram e ganham vida, conectando
                ancestralidade, pertencimento e transformação social. Sua história acompanha a própria
                caminhada do Coletivo Mulheres Negras da Periferia: uma construção feita no território,
                com o território e para o território.
              </p>
            </div>
          </div>

          <div className="cmn-prop-casa__comparison">
            {/* Bloco 1: ANTES */}
            <div className="cmn-prop-casa__item cmn-prop-casa__item--antes">
              <div className="cmn-prop-casa__label-bar">
                <span className="cmn-prop-casa__label">ANTES</span>
                <span className="cmn-prop-casa__label-line" aria-hidden="true" />
              </div>
              <div className="cmn-prop-casa__image-wrapper">
                <img
                  src={antesCasaImg}
                  alt="Fotografia do espaço da Casa das Pretas antes da transformação comunitária"
                  className="cmn-prop-casa__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Bloco 2: DEPOIS */}
            <div className="cmn-prop-casa__item cmn-prop-casa__item--depois">
              <div className="cmn-prop-casa__label-bar">
                <span className="cmn-prop-casa__label cmn-prop-casa__label--highlight">DEPOIS</span>
                <span className="cmn-prop-casa__label-line cmn-prop-casa__label-line--highlight" aria-hidden="true" />
              </div>
              <div className="cmn-prop-casa__image-wrapper">
                <img
                  src={depoisCasaImg}
                  alt="Fotografia do espaço da Casa das Pretas reformado e transformado"
                  className="cmn-prop-casa__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Endereço Institucional da Sede */}
          <address className="cmn-prop-casa__address">
            <div className="cmn-prop-casa__address-icon-wrap" aria-hidden="true">
              <MapPin size={18} />
            </div>
            <div className="cmn-prop-casa__address-body">
              <span className="cmn-prop-casa__address-tag">ONDE ESTAMOS • CASA DAS PRETAS</span>
              <p className="cmn-prop-casa__address-text">
                <strong>Sede:</strong> Av. José Sarney, nº 1, Bom Jesus, São Luís, MA, CEP: 65044-520
              </p>
            </div>
          </address>
        </div>
      </section>

      {/* ============================================================
          4. EQUIPE DE TRABALHO (CARROSSEL COMPACTO)
          ============================================================ */}
      <section
        className="cmn-prop-equipe"
        aria-label="Equipe de trabalho do Coletivo"
        aria-roledescription={teamMembers.length > 0 ? 'carousel' : undefined}
      >
        <div className="cmn-institutional-container">
          <div className="cmn-prop-equipe__header">
            <div className="cmn-prop-section-badge">EQUIPE DE TRABALHO 〰</div>
            <h2 className="cmn-prop-equipe__title">Quem faz o Coletivo acontecer.</h2>
          </div>

          {teamMembers.length > 0 ? (
            <>
              <div
                className="cmn-prop-equipe__viewport"
                onTouchStart={handleTeamTouchStart}
                onTouchEnd={handleTeamTouchEnd}
              >
                <div
                  className={`cmn-prop-equipe__track${shouldCenterTeamTrack ? ' cmn-prop-equipe__track--centered' : ''
                    }`}
                  style={{ '--team-index': safeTeamIndex }}
                >
                  {teamMembers.map((member) => {
                    const localFallbackPhoto = resolveLocalTeamPhoto(member)
                    const candidatePhotos = [
                      member.photo,
                      member.fallbackPhoto,
                      localFallbackPhoto,
                    ].filter((src, idx, arr) => Boolean(src) && arr.indexOf(src) === idx)

                    const activePhoto =
                      candidatePhotos.find(
                        (src) => !failedTeamPhotos[`${member.id}:${src}`]
                      ) || null

                    return (
                      <article key={member.id} className="cmn-prop-equipe__card">
                        <div className="cmn-prop-equipe__photo-wrap">
                          {activePhoto ? (
                            <img
                              key={activePhoto}
                              src={activePhoto}
                              alt={`${member.name} - ${member.role}`}
                              className="cmn-prop-equipe__photo"
                              style={{
                                objectPosition:
                                  member.objectPosition || DEFAULT_TEAM_PHOTO_POSITION,
                              }}
                              loading="eager"
                              decoding="auto"
                              onError={() => {
                                const failureKey = `${member.id}:${activePhoto}`
                                setFailedTeamPhotos((prev) =>
                                  prev[failureKey]
                                    ? prev
                                    : { ...prev, [failureKey]: true }
                                )
                              }}
                            />
                          ) : (
                            <div
                              className="cmn-prop-equipe__photo-placeholder"
                              aria-hidden="true"
                            >
                              <span className="cmn-prop-equipe__photo-placeholder-badge">
                                <User size={30} strokeWidth={1.6} />
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="cmn-prop-equipe__card-body">
                          <span className="cmn-prop-equipe__role">{member.role}</span>
                          <h3 className="cmn-prop-equipe__name">{member.name}</h3>
                          <span
                            className={`cmn-prop-equipe__nucleo${member.nucleo === 'Núcleo Gestor'
                              ? ' cmn-prop-equipe__nucleo--gestor'
                              : member.nucleo === 'Núcleo Operacional'
                                ? ' cmn-prop-equipe__nucleo--operacional'
                                : ''
                              }`}
                          >
                            {member.nucleo}
                          </span>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>

              {maxTeamIndex > 0 && (
                <div className="cmn-prop-equipe__controls-bar">
                  <div
                    className="cmn-prop-equipe__nav"
                    aria-label="Navegação do carrossel da equipe"
                  >
                    <button
                      type="button"
                      className="cmn-prop-equipe__nav-btn"
                      onClick={handlePrevTeam}
                      aria-label="Integrante anterior"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="cmn-prop-equipe__nav-btn"
                      onClick={handleNextTeam}
                      aria-label="Próxima integrante"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {maxTeamIndex > 0 && (
                <div
                  className="cmn-prop-equipe__dots"
                  role="tablist"
                  aria-label="Posição no carrossel"
                >
                  {Array.from({ length: maxTeamIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={safeTeamIndex === idx}
                      aria-label={`Ir para o slide ${idx + 1}`}
                      className={`cmn-prop-equipe__dot${safeTeamIndex === idx ? ' cmn-prop-equipe__dot--active' : ''
                        }`}
                      onClick={() => setTeamIndex(idx)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="cmn-prop-equipe__empty" role="status">
              A equipe de trabalho está sendo atualizada no momento.
            </p>
          )}
        </div>
      </section>

      {/* ============================================================
          5. NOSSOS VALORES
          ============================================================ */}
      <section className="cmn-prop-valores" aria-label="Nossos Valores">
        <div className="cmn-institutional-container">
          <div className="cmn-prop-valores__header">
            <div className="cmn-prop-section-badge">PRINCÍPIOS QUE NOS GUIAM</div>
            <h2 className="cmn-prop-valores__title">Nossos Valores</h2>
          </div>

          <div className="cmn-prop-valores__timeline">
            <div className="cmn-prop-valor-node">
              <div className="cmn-prop-valor-node__top">
                <span className="cmn-prop-valor-node__num">01</span>
                <span className="cmn-prop-valor-node__bullet" aria-hidden="true" />
              </div>
              <h3 className="cmn-prop-valor-node__name">COMPROMISSO</h3>
              <p className="cmn-prop-valor-node__desc">
                Dedicação contínua com a transformação das vidas e do território.
              </p>
            </div>

            <div className="cmn-prop-valor-node">
              <div className="cmn-prop-valor-node__top">
                <span className="cmn-prop-valor-node__num">02</span>
                <span className="cmn-prop-valor-node__bullet cmn-prop-valor-node__bullet--yellow" aria-hidden="true" />
              </div>
              <h3 className="cmn-prop-valor-node__name">HONESTIDADE</h3>
              <p className="cmn-prop-valor-node__desc">
                Relações verdadeiras, éticas e construídas na escuta e respeito mútuo.
              </p>
            </div>

            <div className="cmn-prop-valor-node">
              <div className="cmn-prop-valor-node__top">
                <span className="cmn-prop-valor-node__num">03</span>
                <span className="cmn-prop-valor-node__bullet cmn-prop-valor-node__bullet--terracotta" aria-hidden="true" />
              </div>
              <h3 className="cmn-prop-valor-node__name">TRANSPARÊNCIA</h3>
              <p className="cmn-prop-valor-node__desc">
                Clareza e responsabilidade em todas as decisões, projetos e recursos.
              </p>
            </div>

            <div className="cmn-prop-valor-node">
              <div className="cmn-prop-valor-node__top">
                <span className="cmn-prop-valor-node__num">04</span>
                <span className="cmn-prop-valor-node__bullet cmn-prop-valor-node__bullet--orange" aria-hidden="true" />
              </div>
              <h3 className="cmn-prop-valor-node__name">RESPEITO ÀS DIVERSIDADES</h3>
              <p className="cmn-prop-valor-node__desc">
                Valorização integral de todas as identidades, vivências e saberes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. FRASE DE IMPACTO EDITORIAL
          ============================================================ */}
      <section className="cmn-prop-quote" aria-label="Citação inspiradora">
        <div className="cmn-institutional-container">
          <div className="cmn-prop-quote__box">
            <div className="cmn-prop-quote__symbol" aria-hidden="true">“</div>
            <blockquote className="cmn-prop-quote__text">
              NOSSO MAIOR ATO DE BEM VIVER E DE REVOLUÇÃO É CONSTRUIR TUDO A PARTIR DE NÓS,{' '}
              <span className="cmn-prop-quote__highlight">MULHERES NEGRAS</span>
            </blockquote>
            <cite className="cmn-prop-quote__author">- Ju do Coroadinho</cite>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. MISSÃO & VISÃO
          ============================================================ */}
      <section className="cmn-prop-mv" aria-label="Missão e Visão">
        <div className="cmn-institutional-container">
          <div className="cmn-prop-mv__grid">
            {/* Bloco Missão */}
            <div className="cmn-prop-mv__item cmn-prop-mv__item--missao">
              <div className="cmn-prop-mv__accent-shape" aria-hidden="true" />
              <div className="cmn-prop-mv__content">
                <span className="cmn-prop-mv__tag">NOSSA RAZÃO DE SER</span>
                <h2 className="cmn-prop-mv__title">MISSÃO</h2>
                <p className="cmn-prop-mv__text">
                  “Promover a qualidade de vida e os direitos das mulheres, crianças e juventudes
                  negras das periferias e favelas, em especial do Coroadinho, de modo a contribuir
                  com o seu empoderamento no âmbito individual, coletivo, político e econômico.”
                </p>
              </div>
            </div>

            {/* Bloco Visão */}
            <div className="cmn-prop-mv__item cmn-prop-mv__item--visao">
              <div className="cmn-prop-mv__accent-shape cmn-prop-mv__accent-shape--gold" aria-hidden="true" />
              <div className="cmn-prop-mv__content">
                <span className="cmn-prop-mv__tag">ONDE QUEREMOS CHEGAR</span>
                <h2 className="cmn-prop-mv__title">VISÃO</h2>
                <p className="cmn-prop-mv__text">
                  “Ser uma referência, no Maranhão, na promoção de ações que garantam a qualidade
                  de vida e os direitos das mulheres, crianças e juventudes negras das periferias e
                  favelas.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          8. COMO ATUAMOS (Faixa Editorial com Números & Temas)
          ============================================================ */}
      <section className="cmn-prop-atuacao" aria-label="Como Atuamos">
        <div className="cmn-institutional-container">
          {/* Cabeçalho */}
          <div className="cmn-prop-atuacao__header">
            <div className="cmn-prop-section-badge">PRESENÇA E IMPACTO</div>
            <h2 className="cmn-prop-atuacao__title">Como atuamos</h2>
            <p className="cmn-prop-atuacao__intro">
              O Coletivo está inserido em um contexto de ausências, mas principalmente de
              potencialidades. Nossas ações constroem caminhos de autonomia e fortalecimento
              comunitário.
            </p>
            <p className="cmn-prop-atuacao__detail">
              Cada território é representado na gestão organizacional por lideranças jovens,
              garantindo representatividade e participação ativa nas decisões. Realizamos rodas de
              conversa e ações sobre as realidades locais, debatendo e articulando políticas
              públicas.
            </p>
          </div>

          {/* Faixa Horizontal de Números (Sem Cards) */}
          <div className="cmn-prop-atuacao__stats-row">
            <div className="cmn-prop-stat-entry">
              <div className="cmn-prop-stat-entry__number">+20</div>
              <div className="cmn-prop-stat-entry__label">
                bairros compõem a Favela do Coroadinho
              </div>
            </div>

            <div className="cmn-prop-stat-entry">
              <div className="cmn-prop-stat-entry__number">12</div>
              <div className="cmn-prop-stat-entry__label">
                territórios alcançados diretamente pelas ações do Coletivo
              </div>
            </div>

            <div className="cmn-prop-stat-entry">
              <div className="cmn-prop-stat-entry__number">1-2</div>
              <div className="cmn-prop-stat-entry__label">
                lideranças jovens representando e articulando cada localidade
              </div>
            </div>
          </div>

          {/* Temas que Abordamos */}
          <div className="cmn-prop-atuacao__themes-section">
            <span className="cmn-prop-atuacao__themes-heading">TEMAS QUE ABORDAMOS NO TERRITÓRIO:</span>
            <ul className="cmn-prop-atuacao__themes-grid">
              <li>Saúde do ciclo menstrual</li>
              <li>Inclusão digital</li>
              <li>Insegurança alimentar</li>
              <li>Acesso à educação e cultura</li>
              <li>Ativismo climático</li>
              <li>Racismo estrutural e ambiental</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ============================================================
          8. NOSSOS EIXOS DE ATUAÇÃO
          ============================================================ */}
      <section className="cmn-prop-eixos" aria-label="Eixos de Atuação">
        <div className="cmn-institutional-container">
          <div className="cmn-prop-eixos__header">
            <div className="cmn-prop-section-badge">NOSSOS EIXOS</div>
            <h2 className="cmn-prop-eixos__title">Frentes Estratégicas</h2>
          </div>

          <div className="cmn-prop-eixos__strip">
            <div className="cmn-prop-eixos__entry">
              <span className="cmn-prop-eixos__num">01</span>
              <div className="cmn-prop-eixos__body">
                <h3 className="cmn-prop-eixos__name">Cultura</h3>
                <p className="cmn-prop-eixos__desc">
                  Ancestralidade, Tambor de Crioula, comunicação comunitária e valorização da memória negra.
                </p>
              </div>
            </div>

            <div className="cmn-prop-eixos__entry">
              <span className="cmn-prop-eixos__num">02</span>
              <div className="cmn-prop-eixos__body">
                <h3 className="cmn-prop-eixos__name">Educação</h3>
                <p className="cmn-prop-eixos__desc">
                  Pretoteca Anastácia, letramento racial, oficinas e formação cidadã continuada.
                </p>
              </div>
            </div>

            <div className="cmn-prop-eixos__entry">
              <span className="cmn-prop-eixos__num">03</span>
              <div className="cmn-prop-eixos__body">
                <h3 className="cmn-prop-eixos__name">Profissionalização</h3>
                <p className="cmn-prop-eixos__desc">
                  Cursos técnicos e desenvolvimento de habilidades práticas para jovens e mulheres.
                </p>
              </div>
            </div>

            <div className="cmn-prop-eixos__entry">
              <span className="cmn-prop-eixos__num">04</span>
              <div className="cmn-prop-eixos__body">
                <h3 className="cmn-prop-eixos__name">Empreendedorismo</h3>
                <p className="cmn-prop-eixos__desc">
                  Geração de renda, autonomia financeira e fortalecimento de redes produtivas locais.
                </p>
              </div>
            </div>

            <div className="cmn-prop-eixos__entry">
              <span className="cmn-prop-eixos__num">05</span>
              <div className="cmn-prop-eixos__body">
                <h3 className="cmn-prop-eixos__name">Soberania Alimentar</h3>
                <p className="cmn-prop-eixos__desc">
                  Cozinha Solidária, nutrição, cuidado comunitário e combate à insegurança alimentar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          10. NOVO CTA FINAL DISCRETO PARA PROJETOS
          ============================================================ */}
      <section className="cmn-prop-cta-final" aria-label="Conheça os Projetos">
        <div className="cmn-prop-cta-final__bg-shape" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-prop-cta-final__content">
            <div className="cmn-prop-section-badge">AÇÃO CONCRETA 〰</div>
            <h2 className="cmn-prop-cta-final__title">
              Nosso propósito ganha vida em{' '}
              <span className="cmn-prop-cta-final__highlight">cada ação.</span>
            </h2>
            <p className="cmn-prop-cta-final__desc">
              Conheça as iniciativas que transformam cultura, cuidado, formação e autonomia em ações
              concretas no território.
            </p>
            <Link to="/#projetos" className="cmn-prop-cta-final__cta">
              <span>CONHEÇA NOSSOS PROJETOS</span>
              <ArrowRight size={17} className="cmn-prop-cta-final__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer padrão institucional */}
      <Footer />
    </div>
  )
}
