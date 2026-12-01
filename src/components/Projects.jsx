import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProjectCard from './ProjectCard'
import './Projects.css'

// Importação das mídias do Tambor de Crioula (1 vídeo + 3 imagens)
import videoTambor from '../assets/projetos/tambor_de_crioula/video_tambor.mp4'
import tamborFoto1 from '../assets/projetos/tambor_de_crioula/tambor-de-crioula1.jpeg'
import tamborFoto2 from '../assets/projetos/tambor_de_crioula/tambor-de-crioula2.jpg'
import tamborFoto3 from '../assets/projetos/tambor_de_crioula/tambor-de-crioula4.jpg'

// Importação das mídias do Tambor de Crioula Mirim (1 vídeo + 3 imagens)
import videoTamborMirim from '../assets/projetos/tambor_de_crioulamirim/video-tambor.mp4'
import mirimFoto1 from '../assets/projetos/tambor_de_crioulamirim/mirim1.jpg'
import mirimFoto2 from '../assets/projetos/tambor_de_crioulamirim/mirim2.jpg'
import mirimFoto3 from '../assets/projetos/tambor_de_crioulamirim/mirim3.jpg'

// Imagem de capa do Lab Negras
import labFoto2 from '../assets/projetos/lab-negras/lab2.jpg'

// Demais vídeos MP4 dos projetos
import videoCine from '../assets/projetos/cine-coroadinho/video-cine-coroado.mp4'
import videoCozinha from '../assets/projetos/cozinha-solidaria/video-cozinha.mp4'
import videoInclusao from '../assets/projetos/inclusao-produtiva/video-inclusao .mp4'
import videoPretoteca from '../assets/projetos/pretoteca/pretotecavideo.mp4'

// Imagem de capa do Quintal Cultural
import quintalFoto1 from '../assets/projetos/Quintal cultural/web/quintal-1.webp'

// Imagem de capa da Capoeira
import capoeiraFoto1 from '../assets/projetos/Capoeira/web/capoeira-jogo.webp'

const PROJECTS_DATA = [
  {
    id: '01',
    slug: 'tambor-de-crioula',
    title: 'Tambor de Crioula',
    category: 'Cultura e ancestralidade',
    description:
      'Preservação e vivência do Tambor de Crioula como expressão de memória, identidade e ancestralidade afro-maranhense.',
    video: videoTambor,
    images: [tamborFoto1, tamborFoto2, tamborFoto3],
    videoPosition: 'center 25%',
    imagePositions: ['center 25%', 'center 20%', 'center 25%'],
  },
  {
    id: '02',
    slug: 'lab-negras',
    title: 'Lab Negras',
    category: 'Formação e justiça social',
    description:
      'Espaço de formação, pesquisa e troca de conhecimentos sobre gênero, raça, território, autonomia e justiça social.',
    images: [labFoto2],
    imagePositions: ['center center'],
  },
  {
    id: '03',
    slug: 'tambor-mirim',
    title: 'Tambor de Crioula Mirim',
    category: 'Cultura e ancestralidade',
    description:
      'Transmissão de saberes e tradições do Tambor de Crioula para crianças e adolescentes, fortalecendo identidade e continuidade cultural.',
    video: videoTamborMirim,
    images: [mirimFoto1, mirimFoto2, mirimFoto3],
    videoPosition: 'center 20%',
    imagePositions: ['center 20%', 'center 25%', 'center 25%'],
  },
  {
    id: '04',
    slug: 'cozinha-solidaria',
    title: 'Cozinha Solidária',
    category: 'Soberania alimentar',
    description:
      'Ação de cuidado e enfrentamento da insegurança alimentar, fortalecendo famílias e mulheres negras em situação de vulnerabilidade.',
    video: videoCozinha,
    videoPosition: 'center center',
  },
  {
    id: '05',
    slug: 'inclusao-produtiva',
    title: 'Inclusão Produtiva',
    category: 'Autonomia e renda',
    description:
      'Cursos, oficinas e capacitações voltadas à autonomia econômica, geração de renda e desenvolvimento de habilidades.',
    video: videoInclusao,
  },
  {
    id: '06',
    slug: 'cine-coroadinho',
    title: 'Cine Coroadinho',
    category: 'Cultura e comunicação',
    description:
      'Iniciativa audiovisual que amplia o acesso ao cinema, promove encontros e valoriza narrativas e experiências da comunidade.',
    video: videoCine,
    videoPosition: 'center center',
  },
  {
    id: '07',
    slug: 'pretoteca',
    title: 'Pretoteca Anastácia',
    category: 'Educação e memória',
    description:
      'Espaço de leitura, memória e letramento racial que valoriza referências, produções e narrativas negras no território.',
    video: videoPretoteca,
  },
  {
    id: '08',
    slug: 'quintal-cultural',
    title: 'Quintal Cultural',
    category: 'Cultura e convivência',
    description:
      'Espaço aberto de arte, cultura, formação, cidadania e encontros comunitários na Casa das Pretas.',
    images: [quintalFoto1],
    imagePositions: ['center 62%'],
  },
  {
    id: '09',
    slug: 'capoeira',
    title: 'Capoeira',
    category: 'Cultura e ancestralidade',
    description:
      'Vivência afro-brasileira de corpo, ritmo, musicalidade e resistência que fortalece crianças, juventudes e mulheres em roda.',
    images: [capoeiraFoto1],
    imagePositions: ['center 25%'],
  },
]

// Função utilitária para calcular páginas de projetos sem deixar cards isolados na última página
function getProjectPages(items, perPage) {
  if (!items || items.length === 0 || perPage <= 0) return []
  if (perPage === 1) {
    return items.map((item) => [item])
  }

  const pages = []
  let startIndex = 0

  while (startIndex < items.length) {
    if (startIndex + perPage >= items.length) {
      // Última página: sempre pega os últimos `perPage` projetos para evitar card isolado
      const start = Math.max(0, items.length - perPage)
      pages.push(items.slice(start, items.length))
      break
    } else {
      pages.push(items.slice(startIndex, startIndex + perPage))
      startIndex += perPage
    }
  }

  return pages
}

export default function Projects() {
  const [currentPage, setCurrentPage] = useState(0)
  const [cardsPerPage, setCardsPerPage] = useState(3)
  const headerRef = useRef(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  // IntersectionObserver para animação suave de entrada do cabeçalho
  useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Ajusta quantidade de cards por visualização conforme o breakpoint
  useEffect(() => {
    const updateCardsPerPage = () => {
      const width = window.innerWidth
      if (width <= 768) {
        setCardsPerPage(1)
      } else if (width <= 1024) {
        setCardsPerPage(2)
      } else {
        setCardsPerPage(3)
      }
    }

    updateCardsPerPage()
    window.addEventListener('resize', updateCardsPerPage)
    return () => window.removeEventListener('resize', updateCardsPerPage)
  }, [])

  // Agrupa os projetos em páginas calculadas sem deixar cards isolados
  const pages = getProjectPages(PROJECTS_DATA, cardsPerPage)
  const totalPages = pages.length
  const safeCurrentPage = Math.min(currentPage, Math.max(0, totalPages - 1))

  const handlePrev = () => {
    setCurrentPage(() => (safeCurrentPage > 0 ? safeCurrentPage - 1 : safeCurrentPage))
  }

  const handleNext = () => {
    setCurrentPage(() => (safeCurrentPage < totalPages - 1 ? safeCurrentPage + 1 : safeCurrentPage))
  }

  const handleProjectClick = (project) => {
    const routeMap = {
      'tambor-de-crioula': '/projetos/tambor-de-crioula',
      'tambor-mirim': '/projetos/tambor-de-crioula-mirim',
      'tambor-de-crioula-mirim': '/projetos/tambor-de-crioula-mirim',
      'lab-negras': '/projetos/lab-negras',
      'cozinha-solidaria': '/projetos/cozinha-solidaria',
      'inclusao-produtiva': '/projetos/inclusao-produtiva',
      'cine-coroadinho': '/projetos/cine-coroadinho',
      'pretoteca': '/projetos/pretoteca-anastacia',
      'pretoteca-anastacia': '/projetos/pretoteca-anastacia',
      'quintal-cultural': '/projetos/quintal-cultural',
      'capoeira': '/projetos/capoeira',
    }
    const targetRoute = routeMap[project.slug]
    if (targetRoute) {
      window.open(targetRoute, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section id="projetos" className="cmn-projects" aria-label="Nossos Projetos">
      <div className="cmn-projects__container">
        {/* Cabeçalho Centralizado, Editorial & Criativo */}
        <header
          ref={headerRef}
          className={`projects-heading ${headerVisible ? 'projects-heading--visible' : ''}`}
        >
          {/* 1. CONHEÇA com pequenos traços decorativos amarelos nas laterais */}
          <div className="projects-heading__subheading">
            <svg
              className="projects-heading__spark projects-heading__spark--left"
              width="20"
              height="12"
              viewBox="0 0 20 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 6H2M10 2L2 6L10 10"
                stroke="var(--cmn-yellow-main, #F2B705)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="projects-heading__intro-label">CONHEÇA</span>

            <svg
              className="projects-heading__spark projects-heading__spark--right"
              width="20"
              height="12"
              viewBox="0 0 20 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 6H18M10 2L18 6L10 10"
                stroke="var(--cmn-yellow-main, #F2B705)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 2. TÍTULO PRINCIPAL (NOSSOS + [PROJETOS]) + Grafismo ancestral à direita */}
          <div className="projects-title-wrapper">
            <h2 className="projects-title">
              <span className="projects-title-light">NOSSOS</span>
              <span className="projects-highlight">
                <svg
                  className="projects-brush"
                  viewBox="0 0 260 56"
                  fill="none"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 28.5C2.2 24.1 3.5 17.8 9.8 13.5C20.5 6.8 48.2 4.1 92.4 3.2C155.8 2.0 218.6 3.8 252.2 8.6C257.8 9.4 259.5 13.2 258.1 17.5C255.4 23.8 238.2 31.2 211.5 35.8C162.2 43.6 78.4 45.8 32.6 42.4C12.8 40.9 4.1 35.2 4.5 28.5Z"
                    fill="var(--cmn-yellow-main, #F2B705)"
                  />
                </svg>
                <span className="projects-word">PROJETOS</span>
              </span>
            </h2>

            {/* Grafismo Ancestral Geométrico à Direita */}
            <div className="projects-ancestral-symbol" aria-hidden="true">
              <svg
                width="24"
                height="48"
                viewBox="0 0 28 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 2L2 14L14 26L26 14L14 2Z"
                  stroke="var(--cmn-orange, #E85D04)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="14" r="2.5" fill="var(--cmn-orange, #E85D04)" />
                <path
                  d="M14 28L2 40L14 52L26 40L14 28Z"
                  stroke="var(--cmn-orange, #E85D04)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="40" r="2.5" fill="var(--cmn-orange, #E85D04)" />
                <line
                  x1="14"
                  y1="2"
                  x2="14"
                  y2="54"
                  stroke="var(--cmn-orange, #E85D04)"
                  strokeWidth="1.2"
                  strokeDasharray="2 3"
                  opacity="0.6"
                />
              </svg>
            </div>
          </div>

          {/* 3. TEXTO DESCRITIVO com linha ondulada à esquerda */}
          <div className="projects-heading__desc-wrapper">
            <svg
              className="projects-heading__wave"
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
            <p className="projects-heading__description">
              Iniciativas de cultura, memória, cuidado, formação e autonomia que nascem no Coroadinho.
            </p>
          </div>
        </header>

        {/* Wrapper do Carrossel com Setas Laterais */}
        <div className="cmn-projects__carousel-wrapper">
          {/* Seta Lateral Esquerda (Desktop/Tablet) */}
          <button
            type="button"
            className="cmn-projects__arrow cmn-projects__arrow--prev cmn-projects__arrow--desktop"
            onClick={handlePrev}
            disabled={safeCurrentPage === 0}
            aria-label="Projetos anteriores"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Viewport do Carrossel de Cards */}
          <div className="cmn-projects__carousel-viewport">
            <div
              className="cmn-projects__carousel-track"
              style={{
                transform: `translateX(-${safeCurrentPage * 100}%)`,
              }}
            >
              {pages.map((pageProjects, pageIndex) => (
                <div
                  key={pageIndex}
                  className="cmn-projects__page"
                  style={{
                    gridTemplateColumns: `repeat(${cardsPerPage}, 1fr)`,
                  }}
                >
                  {pageProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onProjectClick={handleProjectClick}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Seta Lateral Direita (Desktop/Tablet) */}
          <button
            type="button"
            className="cmn-projects__arrow cmn-projects__arrow--next cmn-projects__arrow--desktop"
            onClick={handleNext}
            disabled={safeCurrentPage === totalPages - 1}
            aria-label="Próximos projetos"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Barra Inferior com Indicadores (e botões de navegação no mobile) */}
        <nav className="cmn-projects__nav-bar" aria-label="Navegação entre páginas de projetos">
          <button
            type="button"
            className="cmn-projects__nav-btn cmn-projects__nav-btn--mobile"
            onClick={handlePrev}
            disabled={safeCurrentPage === 0}
            aria-label="Projetos anteriores"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="cmn-projects__dots" role="tablist" aria-label="Indicadores de página">
            {pages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={safeCurrentPage === idx}
                aria-label={`Ir para a página ${idx + 1}`}
                className={`cmn-projects__dot ${safeCurrentPage === idx ? 'cmn-projects__dot--active' : ''}`}
                onClick={() => setCurrentPage(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="cmn-projects__nav-btn cmn-projects__nav-btn--mobile"
            onClick={handleNext}
            disabled={safeCurrentPage === totalPages - 1}
            aria-label="Próximos projetos"
          >
            <ChevronRight size={20} />
          </button>
        </nav>
      </div>
    </section>
  )
}
