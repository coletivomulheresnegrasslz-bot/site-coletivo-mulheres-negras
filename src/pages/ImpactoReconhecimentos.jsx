import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Sparkles,
  X,
  Smartphone,
  Globe,
  FileText,
  BookOpen,
  Download,
  Image as ImageIcon,
} from 'lucide-react'
import cartilhaLabPdf from '../assets/CartilhaLAB.pdf'
import certCidadaniaPeriferia from '../assets/reconhecimento/web/premio-cidadania-na-periferia.webp'
import certPeriferiaViva from '../assets/reconhecimento/web/premio-periferia-viva.webp'
import certMeritoCultural from '../assets/reconhecimento/web/merito-cultural-consecma.webp'
import certMocaoMpma from '../assets/reconhecimento/web/mocao-reconhecimento-mpma.webp'
import Footer from '../components/Footer'
import {
  fetchPublicImpactData,
  sanitizeExternalUrl,
} from '../lib/impactPublicService'
import './ImpactoReconhecimentos.css'

const MILESTONE_ICON_MAP = {
  smartphone: Smartphone,
  globe: Globe,
  'file-text': FileText,
  'book-open': BookOpen,
}

const LOCAL_DOWNLOAD_ASSETS = {
  'src/assets/CartilhaLAB.pdf': {
    href: cartilhaLabPdf,
    download: 'CartilhaLAB.pdf',
  },
  'CartilhaLAB.pdf': {
    href: cartilhaLabPdf,
    download: 'CartilhaLAB.pdf',
  },
}

const LOCAL_CERTIFICATE_FALLBACKS = {
  'recognitions/premio-cidadania-na-periferia.webp': certCidadaniaPeriferia,
  'recognitions/premio-periferia-viva.webp': certPeriferiaViva,
  'recognitions/merito-cultural-consecma.webp': certMeritoCultural,
  'recognitions/mocao-reconhecimento-mpma.webp': certMocaoMpma,
}

function resolveMilestoneIcon(iconKey) {
  const normalized =
    typeof iconKey === 'string' ? iconKey.trim().toLowerCase() : ''
  return MILESTONE_ICON_MAP[normalized] || Sparkles
}

function resolveLocalDownloadAsset(path) {
  if (typeof path !== 'string') return null
  const normalized = path.trim().replace(/^\/+/, '')
  if (!normalized) return null

  if (LOCAL_DOWNLOAD_ASSETS[normalized]) {
    return LOCAL_DOWNLOAD_ASSETS[normalized]
  }

  const lower = normalized.toLowerCase()
  const matchedKey = Object.keys(LOCAL_DOWNLOAD_ASSETS).find(
    (key) => key.toLowerCase() === lower
  )

  return matchedKey ? LOCAL_DOWNLOAD_ASSETS[matchedKey] : null
}

function resolveLocalCertificateFallback(path) {
  if (typeof path !== 'string') return null
  const normalized = path.trim().replace(/^\/+/, '')
  if (!normalized) return null

  return LOCAL_CERTIFICATE_FALLBACKS[normalized] || null
}

function resolveSectionPeriod(items) {
  const uniquePeriods = []

  for (const item of items) {
    const value = typeof item?.period === 'string' ? item.period.trim() : ''
    if (value && !uniquePeriods.includes(value)) {
      uniquePeriods.push(value)
    }
  }

  if (uniquePeriods.length === 1) {
    return { mode: 'single', label: uniquePeriods[0] }
  }

  if (uniquePeriods.length > 1) {
    return { mode: 'multiple', label: uniquePeriods.join(' • ') }
  }

  return { mode: 'none', label: null }
}

function mapServiceStatToView(item) {
  return {
    id: item.id,
    axis: item.axis,
    value: item.value,
    prefix: item.prefix || '',
    suffix: item.suffix || '',
    label: item.label,
    period: item.period || null,
    featured: Boolean(item.featured),
  }
}

function resolveMilestoneAction(item) {
  const localDownload = resolveLocalDownloadAsset(item.downloadPath)
  if (localDownload) {
    return {
      href: localDownload.href,
      download: localDownload.download,
      external: false,
      isDownload: true,
    }
  }

  const remoteDownloadUrl = sanitizeExternalUrl(item.downloadPath)
  if (remoteDownloadUrl) {
    return {
      href: remoteDownloadUrl,
      download: true,
      external: true,
      isDownload: true,
    }
  }

  const remoteActionUrl = sanitizeExternalUrl(item.actionUrl)
  if (remoteActionUrl) {
    return {
      href: remoteActionUrl,
      download: undefined,
      external: true,
      isDownload: false,
    }
  }

  return {
    href: null,
    download: undefined,
    external: false,
    isDownload: false,
  }
}

function mapServiceMilestoneToView(item) {
  const action = resolveMilestoneAction(item)
  return {
    id: item.id,
    tag: item.tag,
    title: item.title,
    iconKey: item.iconKey,
    href: action.href,
    external: action.external,
    download: action.download,
    isDownload: action.isDownload,
    actionLabel: action.href ? item.actionLabel : null,
    period: item.period || null,
  }
}

function mapServiceRecognitionToView(item, index) {
  const localFallback = resolveLocalCertificateFallback(
    item.certificateImagePath
  )
  const primaryImg = item.certificateImageUrl || localFallback || null
  const fallbackImg =
    item.certificateImageUrl &&
      localFallback &&
      item.certificateImageUrl !== localFallback
      ? localFallback
      : null

  return {
    id: item.id,
    num: item.num || String(index + 1).padStart(2, '0'),
    titulo: item.title,
    tipo: item.recognitionType || null,
    orgao: item.organization,
    ano: String(item.year),
    dataCertificado: item.certificateDate || null,
    detalhe: item.detail,
    certificadoImg: primaryImg,
    certificadoFallbackImg: fallbackImg,
  }
}

/**
 * ============================================================
 * DADOS COMPROVADOS (FALLBACK LOCAL): PREMIAÇÕES E RECONHECIMENTOS
 * ============================================================
 * Fontes: Certificados e Moções Oficiais (MDHC, Ministério das Cidades,
 * CONSECMA/SECMA, MPMA, Redes da Maré e SEMU-MA).
 */
const FALLBACK_PREMIACOES = [
  // ============================================================
  // 2024
  // ============================================================
  {
    id: 'fallback-premio-cidadania-na-periferia',
    num: '01',
    titulo: 'Prêmio CIDADANIA NA PERIFERIA',
    orgao: 'Ministério dos Direitos Humanos e da Cidadania (MDHC)',
    ano: '2024',
    dataCertificado: '10 de dezembro de 2024',
    detalhe:
      'Certificado de Reconhecimento concedido em 10 de dezembro de 2024 ao Coletivo Mulheres Negras da Periferia pelo compromisso e dedicação em potencializar, valorizar e desenvolver projetos que promovem os direitos humanos, a cidadania, a justiça e a equidade nas favelas e periferias.',
    certificadoImg: certCidadaniaPeriferia,
    certificadoFallbackImg: null,
  },
  {
    id: 'fallback-homenagem-juliana-costa',
    num: '02',
    titulo: 'Homenagem às Mulheres Negras - Juliana Costa',
    tipo: 'RECONHECIMENTO INDIVIDUAL',
    orgao: 'Governo do Maranhão / SEMU',
    ano: '2024',
    detalhe:
      'Reconhecimento individual concedido pela Secretaria de Estado da Mulher à liderança e fundadora Juliana Costa por sua relevante colaboração no protagonismo e fortalecimento de meninas e mulheres do Maranhão.',
    certificadoImg: null,
    certificadoFallbackImg: null,
  },
  {
    id: 'fallback-mostra-dancas-tambor',
    num: '03',
    titulo: '1ª Mostra de Danças - Tambor de Crioula',
    orgao: 'Redes da Maré / Centro de Artes da Maré (RJ)',
    ano: '2024',
    detalhe:
      'Certificado de participação e intercâmbio cultural concedido ao grupo Tambor de Crioula Filhas de São Benedito na 1ª Edição da Mostra de Danças realizada no Rio de Janeiro.',
    certificadoImg: null,
    certificadoFallbackImg: null,
  },

  // ============================================================
  // 2023
  // ============================================================
  {
    id: 'fallback-premio-periferia-viva',
    num: '04',
    titulo: 'Prêmio PERIFERIA VIVA',
    orgao: 'Ministério das Cidades - Secretaria Nacional de Periferias',
    ano: '2023',
    dataCertificado: 'Brasília, 13 de dezembro de 2023',
    detalhe:
      'Certificado de Premiação concedido à iniciativa Casa das Pretas - Coletivo Mulheres Negras da Periferia (Portaria nº 1.385, de 27 de outubro de 2023; Brasília, 13 de dezembro de 2023) em reconhecimento à atuação relevante no enfrentamento da desigualdade socioespacial e na qualificação e potencialização de territórios periféricos.',
    certificadoImg: certPeriferiaViva,
    certificadoFallbackImg: null,
  },
  {
    id: 'fallback-edital-pontos-leitura',
    num: '05',
    titulo: 'Edital PONTOS DE LEITURA',
    orgao: 'Ministério da Cultura (MinC)',
    ano: '2023',
    detalhe:
      'Conquista com a iniciativa comunitária (atual Pretoteca Anastácia) para incentivo à leitura, difusão de acervo antirracista e letramento racial no território.',
    certificadoImg: null,
    certificadoFallbackImg: null,
  },
  {
    id: 'fallback-merito-cultural-consecma',
    num: '06',
    titulo: 'Certificado de Mérito Cultural',
    orgao: 'Conselho Estadual de Cultura do Maranhão (CONSECMA / SECMA)',
    ano: '2023',
    dataCertificado: 'São Luís, 25 de outubro de 2023',
    detalhe:
      'Outorga oficial de Mérito Cultural concedida em São Luís, em 25 de outubro de 2023, ao grupo Tambor de Crioula Filhas de São Benedito pela dedicação e contribuição ao desenvolvimento da cultura no Estado do Maranhão.',
    certificadoImg: certMeritoCultural,
    certificadoFallbackImg: null,
  },
  {
    id: 'fallback-mocao-reconhecimento-mpma',
    num: '07',
    titulo: 'Moção de Reconhecimento - MPMA',
    orgao: 'Ministério Público do Maranhão (ESMP-MA)',
    ano: '2023',
    dataCertificado: 'São Luís, 7 de dezembro de 2023',
    detalhe:
      'Conferida à Casa das Pretas - Coletivo Mulheres Negras da Periferia em São Luís, em 7 de dezembro de 2023, durante o 13º Congresso Estadual do Ministério Público, em agradecimento pela relevante contribuição no conteúdo formativo com recorte étnico-racial nas atividades da ESMP-MA.',
    certificadoImg: certMocaoMpma,
    certificadoFallbackImg: null,
  },
]


/**
 * ============================================================
 * INDICADORES DE IMPACTO (FALLBACK LOCAL) - MÉDIA DE ATENDIMENTOS
 * ============================================================
 */
const FALLBACK_IMPACTO_STATS = [
  {
    id: 'fallback-stat-soberania-alimentar',
    value: 1000,
    prefix: '+',
    suffix: '',
    label: 'famílias atendidas com distribuição de alimentos (sopão, cesta verde)',
    axis: 'Soberania Alimentar',
    period: '2025/26',
    featured: true,
  },
  {
    id: 'fallback-stat-cultura-infancia',
    value: 50,
    prefix: '',
    suffix: '',
    label: 'crianças entre 05 e 15 anos atendidas pelo Projeto Tambor de Crioula Mirim Filhas de São Benedito',
    axis: 'Cultura & Infância',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-inclusao-produtiva',
    value: 50,
    prefix: '',
    suffix: '',
    label: 'mulheres capacitadas no Curso de doces e salgados',
    axis: 'Inclusão Produtiva',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-profissionalizacao',
    value: 30,
    prefix: '+',
    suffix: '',
    label: 'mulheres capacitadas no Curso de Tranças',
    axis: 'Profissionalização',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-juventude-renda',
    value: 40,
    prefix: '',
    suffix: '',
    label: 'jovens capacitados/as no Curso de Barbeiro/a',
    axis: 'Juventude & Renda',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-formacao-direitos',
    value: 20,
    prefix: '+',
    suffix: '',
    label: 'oficinas e rodas de conversas sobre justiça climática, comunicação periférica, alimentação saudável, pobreza menstrual e outros',
    axis: 'Formação & Direitos',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-cultura-ancestralidade',
    value: 10,
    prefix: '+',
    suffix: '',
    label: 'apresentações externas do Tambor de Crioula adulto e Mirim',
    axis: 'Cultura & Ancestralidade',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-quintal-cultural',
    value: 10,
    prefix: '+',
    suffix: '',
    label: 'eventos culturais',
    axis: 'Quintal Cultural',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-intercambio-academico',
    value: 10,
    prefix: '+',
    suffix: '',
    label: 'visitas de universitários/cursos (públicos e privados)',
    axis: 'Intercâmbio Acadêmico',
    period: '2025/26',
    featured: false,
  },
  {
    id: 'fallback-stat-rede-territorial',
    value: 5,
    prefix: '',
    suffix: '',
    label: 'visitas de escolas e instituições comunitárias do território',
    axis: 'Rede Territorial',
    period: '2025/26',
    featured: false,
  },
]

/**
 * ============================================================
 * MARCOS E LANÇAMENTOS RECENTES (FALLBACK LOCAL)
 * ============================================================
 */
const FALLBACK_LANCAMENTOS = [
  {
    id: 'app-enfrentamento',
    tag: 'Tecnologia & Proteção',
    title: 'Lançamento do App de Enfrentamento aos ciclos de violência contra a mulher no Coroadinho',
    iconKey: 'smartphone',
    href: 'https://casadaspretas.netlify.app/',
    external: true,
    download: undefined,
    isDownload: false,
    actionLabel: 'ACESSAR PROJETO',
    period: '2025/26',
  },
  {
    id: 'site-institucional',
    tag: 'Comunicação Institucional',
    title: 'Lançamento do site institucional',
    iconKey: 'globe',
    href: null,
    external: false,
    download: undefined,
    isDownload: false,
    actionLabel: null,
    period: '2025/26',
  },
  {
    id: 'cartilha-climatica',
    tag: 'Justiça Climática',
    title: 'Lançamento da Cartilha climática “Mulheres periféricas: território, raça, gênero e adaptação climática”',
    iconKey: 'file-text',
    href: cartilhaLabPdf,
    external: false,
    download: 'CartilhaLAB.pdf',
    isDownload: true,
    actionLabel: 'BAIXAR CARTILHA (PDF)',
    period: '2025/26',
  },
  {
    id: 'livro-intelectualidade',
    tag: 'Produção Intelectual',
    title: 'Lançamento do livro “Intelectualidade periférica das mulheres negras: saberes e práticas dos movimentos de base comunitária”',
    iconKey: 'book-open',
    href: null,
    external: false,
    download: undefined,
    isDownload: false,
    actionLabel: null,
    period: '2025/26',
  },
]

/**
 * Componente de Contagem Progressiva (Count Up) com requestAnimationFrame e easing
 */
function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 1300,
  start = false,
}) {
  const [displayValue, setDisplayValue] = useState(0)
  const animationFrameRef = useRef(null)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (prefersReducedMotion || !start) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
      return
    }

    let startTime = null

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const rawProgress = Math.min(elapsed / duration, 1)
      // Easing: easeOutCubic (desaceleração suave próxima ao valor final)
      const progress = 1 - Math.pow(1 - rawProgress, 3)
      const current = Math.round(progress * value)

      setDisplayValue(current)

      if (rawProgress < 1) {
        animationFrameRef.current = requestAnimationFrame(step)
      } else {
        setDisplayValue(value)
        animationFrameRef.current = null
      }
    }

    animationFrameRef.current = requestAnimationFrame(step)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
    }
  }, [start, value, duration, prefersReducedMotion])

  const shownValue = !start ? 0 : prefersReducedMotion ? value : displayValue
  const formattedNumber = new Intl.NumberFormat('pt-BR').format(shownValue)

  return (
    <span className="cmn-imp-stat-num">
      {prefix}{formattedNumber}{suffix}
    </span>
  )
}

/**
 * Página Institucional: Impacto e Reconhecimentos (/impacto-reconhecimentos)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 */
export default function ImpactoReconhecimentos() {
  const metricsGridRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [stats, setStats] = useState(FALLBACK_IMPACTO_STATS)
  const [milestones, setMilestones] = useState(FALLBACK_LANCAMENTOS)
  const [recognitions, setRecognitions] = useState(FALLBACK_PREMIACOES)
  const [selectedCert, setSelectedCert] = useState(null)
  const [certImgPhase, setCertImgPhase] = useState('primary')

  useEffect(() => {
    document.title = 'Impacto e Reconhecimentos • Coletivo Mulheres Negras da Periferia'
  }, [])

  useEffect(() => {
    let active = true

    fetchPublicImpactData()
      .then((result) => {
        if (!active || !result) return

        if (result.stats?.status === 'ok' && result.stats.items.length > 0) {
          setStats(result.stats.items.map(mapServiceStatToView))
        } else if (result.stats?.status === 'error') {
          console.warn(
            'Não foi possível carregar os indicadores de impacto do Supabase, mantendo fallback local:',
            result.stats.error
          )
        }

        if (
          result.milestones?.status === 'ok' &&
          result.milestones.items.length > 0
        ) {
          setMilestones(result.milestones.items.map(mapServiceMilestoneToView))
        } else if (result.milestones?.status === 'error') {
          console.warn(
            'Não foi possível carregar os marcos e lançamentos do Supabase, mantendo fallback local:',
            result.milestones.error
          )
        }

        if (
          result.recognitions?.status === 'ok' &&
          result.recognitions.items.length > 0
        ) {
          setRecognitions(
            result.recognitions.items.map(mapServiceRecognitionToView)
          )
        } else if (result.recognitions?.status === 'error') {
          console.warn(
            'Não foi possível carregar os reconhecimentos do Supabase, mantendo fallback local:',
            result.recognitions.error
          )
        }
      })
      .catch((err) => {
        if (!active) return
        console.warn(
          'Não foi possível carregar os dados de Impacto e Reconhecimentos do Supabase, mantendo fallback local:',
          err
        )
      })

    return () => {
      active = false
    }
  }, [])

  function openCertModal(premio) {
    setSelectedCert(premio)
    setCertImgPhase('primary')
  }

  function closeCertModal() {
    setSelectedCert(null)
    setCertImgPhase('primary')
  }

  function handleCertImgError() {
    if (
      certImgPhase === 'primary' &&
      selectedCert?.certificadoFallbackImg &&
      selectedCert.certificadoFallbackImg !== selectedCert.certificadoImg
    ) {
      setCertImgPhase('fallback')
      return
    }

    setCertImgPhase('failed')
  }

  // Fecha modal de certificado com a tecla Escape e trava scroll do fundo
  useEffect(() => {
    if (!selectedCert) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null)
        setCertImgPhase('primary')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCert])

  useEffect(() => {
    const element = metricsGridRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -5% 0px',
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  const statsPeriod = resolveSectionPeriod(stats)
  const milestonesPeriod = resolveSectionPeriod(milestones)

  const statsBadgeLabel =
    statsPeriod.mode === 'single'
      ? `MÉDIA DE ATENDIMENTOS • ${statsPeriod.label}`
      : 'MÉDIA DE ATENDIMENTOS'

  const statsSubtitleLead =
    statsPeriod.mode === 'single'
      ? statsPeriod.label === '2025/26'
        ? `Dados da média de atendimentos nos últimos dois anos (${statsPeriod.label}).`
        : `Dados da média de atendimentos no período (${statsPeriod.label}).`
      : statsPeriod.mode === 'multiple'
        ? `Dados consolidados da média de atendimentos (${statsPeriod.label}).`
        : 'Dados consolidados da média de atendimentos do Coletivo.'

  const milestonesBadgeLabel =
    milestonesPeriod.mode === 'single'
      ? `MARCOS & LANÇAMENTOS • ${milestonesPeriod.label}`
      : 'MARCOS & LANÇAMENTOS'

  const milestonesAriaLabel =
    milestonesPeriod.mode === 'single'
      ? `Marcos e Lançamentos ${milestonesPeriod.label}`
      : 'Marcos e Lançamentos'

  const modalImgSrc = !selectedCert
    ? null
    : certImgPhase === 'primary'
      ? selectedCert.certificadoImg
      : certImgPhase === 'fallback'
        ? selectedCert.certificadoFallbackImg
        : null

  return (
    <div className="cmn-page-impacto">
      {/* ============================================================
          1. HERO INTERNO
          ============================================================ */}
      <section className="cmn-imp-hero" aria-label="Apresentação de Impacto e Reconhecimento">
        <div className="cmn-imp-hero__bg-accent" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-imp-hero__content">
            <div className="cmn-imp-hero__eyebrow">
              <Sparkles size={14} className="cmn-imp-hero__eyebrow-icon" aria-hidden="true" />
              <span>IMPACTO E RECONHECIMENTO 〰</span>
            </div>

            <h1 className="cmn-imp-hero__title">
              Uma trajetória que<br />
              <span className="cmn-imp-hero__title-highlight">deixa marcas.</span>
            </h1>

            <p className="cmn-imp-hero__desc">
              Resultados, reconhecimentos e histórias que mostram a força de uma atuação construída a
              partir do território.
            </p>

            <div className="cmn-imp-hero__graphic" aria-hidden="true">
              <span className="cmn-imp-hero__graphic-dot" />
              <span className="cmn-imp-hero__graphic-line" />
              <span className="cmn-imp-hero__graphic-dot cmn-imp-hero__graphic-dot--orange" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. PRIMEIRA SEÇÃO - IMPACTO EM NÚMEROS
          ============================================================ */}
      <section
        className="cmn-imp-numeros"
        aria-label="Nosso Impacto em Movimento"
      >
        <div className="cmn-institutional-container">
          <div className="cmn-imp-header-block">
            <span className="cmn-imp-section-badge">{statsBadgeLabel}</span>
            <h2 className="cmn-imp-section-title">
              Nosso impacto<br />
              em movimento.
            </h2>
            <p className="cmn-imp-section-subtitle">
              {statsSubtitleLead}
              <br />
              Transformação social que amplia direitos, cria oportunidades e fortalece territórios.
            </p>
          </div>

          <div ref={metricsGridRef} className="cmn-imp-stats-grid">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className={`cmn-imp-stat-card${stat.featured ? ' cmn-imp-stat-card--featured' : ''}`}
              >
                <span className="cmn-imp-stat-eixo">{stat.axis}</span>
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  duration={1300}
                  start={isVisible}
                />
                <p className="cmn-imp-stat-desc">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Marcos e Lançamentos */}
          <div className="cmn-imp-lancamentos" aria-label={milestonesAriaLabel}>
            <div className="cmn-imp-lancamentos__header">
              <span className="cmn-imp-section-badge">{milestonesBadgeLabel}</span>
              <h3 className="cmn-imp-lancamentos__title">
                Publicações e ferramentas que ampliam nossa atuação.
              </h3>
            </div>

            <div className="cmn-imp-lancamentos__grid">
              {milestones.map((item) => {
                const IconComponent = resolveMilestoneIcon(item.iconKey)
                const cardContent = (
                  <>
                    <div className="cmn-imp-lancamento-card__icon-wrap" aria-hidden="true">
                      <IconComponent size={18} />
                    </div>
                    <div className="cmn-imp-lancamento-card__body">
                      <span className="cmn-imp-lancamento-card__tag">{item.tag}</span>
                      <p className="cmn-imp-lancamento-card__title">{item.title}</p>
                      {item.href && item.actionLabel && (
                        <span className="cmn-imp-lancamento-card__action">
                          <span>{item.actionLabel}</span>
                          {item.isDownload ? (
                            <Download size={14} className="cmn-imp-lancamento-card__action-icon" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight size={14} className="cmn-imp-lancamento-card__action-icon" aria-hidden="true" />
                          )}
                        </span>
                      )}
                    </div>
                  </>
                )

                if (item.href) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      className="cmn-imp-lancamento-card cmn-imp-lancamento-card--interactive"
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      download={item.download || undefined}
                    >
                      {cardContent}
                    </a>
                  )
                }

                return (
                  <article key={item.id} className="cmn-imp-lancamento-card">
                    {cardContent}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. SEGUNDA SEÇÃO - PREMIAÇÕES E EDITAIS
          ============================================================ */}
      <section className="cmn-imp-premiacoes" aria-label="Premiações e Editais">
        <div className="cmn-institutional-container">
          <div className="cmn-imp-header-block">
            <span className="cmn-imp-section-badge">RECONHECIMENTO</span>
            <h2 className="cmn-imp-section-title">
              Reconhecimentos que<br />
              fortalecem nossa caminhada.
            </h2>
          </div>

          <div className="cmn-imp-premios-list">
            {recognitions.map((premio) => {
              const hasCert = Boolean(premio.certificadoImg)
              return (
                <div
                  key={premio.id}
                  className={`cmn-imp-premio-row${hasCert ? ' cmn-imp-premio-row--clickable' : ''}`}
                  role={hasCert ? 'button' : undefined}
                  tabIndex={hasCert ? 0 : undefined}
                  aria-label={hasCert ? `Ver certificado: ${premio.titulo}` : undefined}
                  onClick={hasCert ? () => openCertModal(premio) : undefined}
                  onKeyDown={
                    hasCert
                      ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          openCertModal(premio)
                        }
                      }
                      : undefined
                  }
                >
                  <div className="cmn-imp-premio-left">
                    <span className="cmn-imp-premio-num">{premio.num}</span>
                    <span className="cmn-imp-premio-divider" aria-hidden="true" />
                  </div>
                  <div className="cmn-imp-premio-body">
                    <div className="cmn-imp-premio-top">
                      <div className="cmn-imp-premio-title-group">
                        <h3 className="cmn-imp-premio-title">{premio.titulo}</h3>
                        {premio.tipo && (
                          <span className="cmn-imp-premio-badge-tipo">
                            {premio.tipo}
                          </span>
                        )}
                      </div>
                      <span className="cmn-imp-premio-tag">
                        <Award size={13} aria-hidden="true" />
                        {premio.orgao} • {premio.ano}
                      </span>
                    </div>
                    <p className="cmn-imp-premio-detalhe">{premio.detalhe}</p>

                    {hasCert && (
                      <div className="cmn-imp-premio-action">
                        <span className="cmn-imp-premio-cert-btn">
                          <ImageIcon size={14} aria-hidden="true" />
                          <span>VER CERTIFICADO</span>
                          <ArrowRight size={13} className="cmn-imp-premio-cert-arrow" aria-hidden="true" />
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FRASE DE TRANSIÇÃO EDITORIAL
          ============================================================ */}
      <section className="cmn-imp-transicao" aria-label="Frase de Inspiração">
        <div className="cmn-institutional-container">
          <div className="cmn-imp-transicao__box">
            <div className="cmn-imp-transicao__symbol" aria-hidden="true">〰</div>
            <blockquote className="cmn-imp-transicao__text">
              “Quando o território transforma, essa história atravessa fronteiras.”
            </blockquote>
          </div>
        </div>
      </section>


      {/* ============================================================
          6. ENCERRAMENTO EDITORIAL & CTA
          ============================================================ */}
      <section className="cmn-imp-encerramento" aria-label="Encerramento e Próximos Passos">
        <div className="cmn-institutional-container">
          <div className="cmn-imp-encerramento__content">
            <span className="cmn-imp-section-badge">CONTINUAMOS CAMINHANDO</span>
            <h2 className="cmn-imp-encerramento__title">
              Impacto se constrói<br />
              <span className="cmn-imp-encerramento__highlight">todos os dias.</span>
            </h2>
            <p className="cmn-imp-encerramento__desc">
              Cada projeto, parceria e reconhecimento fortalece uma caminhada coletiva que começa no
              território.
            </p>
            <Link to="/#projetos" className="cmn-imp-encerramento__cta">
              <span>CONHEÇA NOSSOS PROJETOS</span>
              <ArrowRight size={17} className="cmn-imp-encerramento__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer padrão institucional */}
      <Footer />

      {/* Modal / Lightbox de Certificado */}
      {selectedCert && (
        <div
          className="cmn-cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cmn-cert-modal-title"
          onClick={closeCertModal}
        >
          <div
            className="cmn-cert-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cmn-cert-modal-close"
              onClick={closeCertModal}
              aria-label="Fechar certificado"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className="cmn-cert-modal-header">
              <span className="cmn-cert-modal-tag">
                {selectedCert.orgao} • {selectedCert.dataCertificado || selectedCert.ano}
              </span>
              <h3 id="cmn-cert-modal-title" className="cmn-cert-modal-title">{selectedCert.titulo}</h3>
            </div>
            <div className="cmn-cert-modal-img-wrap">
              {modalImgSrc ? (
                <img
                  key={certImgPhase}
                  src={modalImgSrc}
                  alt={`Certificado oficial: ${selectedCert.titulo}`}
                  className="cmn-cert-modal-img"
                  onError={handleCertImgError}
                />
              ) : (
                <div className="cmn-cert-modal-fallback" role="status">
                  <ImageIcon size={28} aria-hidden="true" />
                  <p>Imagem do certificado indisponível no momento.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
