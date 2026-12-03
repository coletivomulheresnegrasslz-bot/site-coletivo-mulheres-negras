import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight, ChevronDown, Plus, Minus, ArrowRight } from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import logomarca from '../assets/logomarca.png'
import './Header.css'

/**
 * Definição dos itens de navegação do Header
 */
const NAV_ITEMS = [
  { label: 'Início', hash: '#inicio' },
  {
    label: 'Nosso Propósito',
    submenuKey: 'proposito',
    hash: '#nosso-proposito',
  },
  {
    label: 'Projetos',
    submenuKey: 'projetos',
    hash: '#projetos',
  },
  { label: 'Território', hash: '#territorio' },
  {
    label: 'Notícias',
    submenuKey: 'noticias',
    hash: '#noticias',
  },
  { label: 'Transparência', path: '/transparencia', hash: '#transparencia' },
  { label: 'Chega Junto!', hash: '#chega-junto' },
]

/**
 * Grupos Editoriais de Projetos para o Dropdown (10 Projetos)
 */
const PROJECT_GROUPS = [
  {
    category: 'CULTURA & ANCESTRALIDADE',
    items: [
      { name: 'Tambor de Crioula', path: '/projetos/tambor-de-crioula' },
      { name: 'Tambor de Crioula Mirim', path: '/projetos/tambor-de-crioula-mirim' },
      { name: 'Capoeira', path: '/projetos/capoeira' },
    ],
  },
  {
    category: 'EDUCAÇÃO & FORMAÇÃO',
    items: [
      { name: 'Pretoteca Anastácia', path: '/projetos/pretoteca-anastacia' },
      { name: 'Lab Negras', path: '/projetos/lab-negras' },
    ],
  },
  {
    category: 'AUTONOMIA & CUIDADO',
    items: [
      { name: 'Inclusão Produtiva', path: '/projetos/inclusao-produtiva' },
      { name: 'Cozinha Solidária', path: '/projetos/cozinha-solidaria' },
      { name: 'Roda de Proteção', path: 'https://casadaspretas.netlify.app/' },
    ],
  },
  {
    category: 'CULTURA & COMUNICAÇÃO',
    items: [
      { name: 'Cine Coroadinho', path: '/projetos/cine-coroadinho' },
      { name: 'Quintal Cultural', path: '/projetos/quintal-cultural' },
    ],
  },
]

/**
 * Componente de Cabeçalho / Navbar do Coletivo Mulheres Negras da Periferia - Casa das Pretas
 * Com submenus editoriais para 'Nosso Propósito' e 'Projetos'
 */
export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#inicio')

  // Estado do submenu desktop ativo: null | 'proposito' | 'projetos'
  const [openSubmenuKey, setOpenSubmenuKey] = useState(null)

  // Estado do accordion mobile: null | 'proposito' | 'projetos'
  const [mobileAccordionKey, setMobileAccordionKey] = useState(null)

  const navRef = useRef(null)
  const submenuTimerRef = useRef(null)

  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const isPropositoPage = location.pathname === '/nosso-proposito'
  const isImpactoPage = location.pathname === '/impacto-reconhecimentos'
  const isNoticiasPage =
    location.pathname === '/noticias' || location.pathname.startsWith('/noticias/')
  const isTransparenciaPage = location.pathname === '/transparencia'

  // Detecta rolagem para alterar o fundo do header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ScrollSpy na Home para atualizar item ativo
  useEffect(() => {
    if (!isHome) return

    const sectionIds = [
      'inicio',
      'nosso-proposito',
      'projetos',
      'territorio',
      'noticias',
      'transparencia',
      'chega-junto',
    ]

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [isHome])

  // Trata tecla Escape e clique fora para fechar menu e submenu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (openSubmenuKey) setOpenSubmenuKey(null)
        if (menuOpen) setMenuOpen(false)
      }
    }

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenSubmenuKey(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)

    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [menuOpen, openSubmenuKey])

  // Helpers para controle com delay seguro no hover
  const handleMouseEnter = (key) => {
    if (submenuTimerRef.current) clearTimeout(submenuTimerRef.current)
    setOpenSubmenuKey(key)
  }

  const handleMouseLeave = () => {
    submenuTimerRef.current = setTimeout(() => {
      setOpenSubmenuKey(null)
    }, 150)
  }

  // Navegação comum para links do menu
  const handleNavClick = (e, item) => {
    e.preventDefault()

    if (item.submenuKey) {
      setOpenSubmenuKey((prev) => (prev === item.submenuKey ? null : item.submenuKey))
      return
    }

    setMenuOpen(false)
    setOpenSubmenuKey(null)

    if (item.path) {
      navigate(item.path)
      return
    }

    // Se estiver fora da Home, navega para a Home com o hash
    if (!isHome) {
      navigate(`/${item.hash}`)
      return
    }

    // Se já estiver na Home
    setActiveSection(item.hash)
    const targetId = item.hash.replace('#', '')
    const targetElement = document.getElementById(targetId)

    if (targetElement) {
      const headerOffset = 80
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    } else if (item.hash === '#inicio') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }

  // Submenu Ações
  const handleAnchorNavigation = (e, hash) => {
    e.preventDefault()
    setOpenSubmenuKey(null)
    setMenuOpen(false)

    if (!isHome) {
      navigate(`/${hash}`)
      return
    }

    setActiveSection(hash)
    const targetId = hash.replace('#', '')
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      const headerOffset = 80
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  const handleRouteNavigation = (e, routePath) => {
    e.preventDefault()
    setOpenSubmenuKey(null)
    setMenuOpen(false)
    navigate(routePath)
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    setOpenSubmenuKey(null)
    if (!isHome) {
      navigate('/')
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }

  const handleApoieClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    setOpenSubmenuKey(null)
    if (!isHome) {
      navigate('/#apoie')
    } else {
      const el = document.getElementById('apoie') || document.getElementById('chega-junto')
      if (el) {
        const headerOffset = 80
        const elementPosition = el.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
      }
    }
  }

  return (
    <header
      className={`cmn-header ${isScrolled ? 'cmn-header--scrolled' : ''}`}
      role="banner"
    >
      <div className="cmn-header__container">
        {/* Logomarca Oficial */}
        <a
          href="/"
          className="cmn-header__logo-link"
          aria-label="Coletivo Mulheres Negras da Periferia - Casa das Pretas (Início)"
          onClick={handleLogoClick}
        >
          <img
            src={logomarca}
            alt="Coletivo Mulheres Negras da Periferia - Casa das Pretas"
            className="cmn-header__logo-img"
          />
        </a>

        {/* Navegação Desktop */}
        <nav
          ref={navRef}
          className="cmn-header__nav"
          aria-label="Navegação Principal"
          role="navigation"
        >
          <ul className="cmn-header__nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (isHome && activeSection === item.hash) ||
                ((isPropositoPage || isImpactoPage) && item.hash === '#nosso-proposito') ||
                (isNoticiasPage && item.hash === '#noticias') ||
                (isTransparenciaPage && item.path === '/transparencia')

              // Itens com Submenu ('Nosso Propósito' e 'Projetos')
              if (item.submenuKey) {
                const isOpen = openSubmenuKey === item.submenuKey

                return (
                  <li
                    key={item.label}
                    className="cmn-header__nav-item cmn-header__nav-item--dropdown"
                    onMouseEnter={() => handleMouseEnter(item.submenuKey)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      className={`cmn-header__nav-link cmn-header__nav-link--has-dropdown ${isActive ? 'cmn-header__nav-link--active' : ''
                        } ${isOpen ? 'cmn-header__nav-link--dropdown-open' : ''}`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-controls={`cmn-submenu-${item.submenuKey}`}
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`cmn-header__dropdown-chevron ${isOpen ? 'cmn-header__dropdown-chevron--open' : ''
                          }`}
                        size={14}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Submenu: Nosso Propósito */}
                    {item.submenuKey === 'proposito' && (
                      <div
                        id="cmn-submenu-proposito"
                        className={`cmn-header__submenu ${isOpen ? 'cmn-header__submenu--open' : ''
                          }`}
                        role="menu"
                        aria-label="Submenu Nosso Propósito"
                      >
                        <div className="cmn-header__submenu-bridge" aria-hidden="true" />

                        <a
                          href="/#nosso-proposito"
                          className="cmn-header__submenu-item"
                          role="menuitem"
                          onClick={(e) => handleAnchorNavigation(e, '#nosso-proposito')}
                        >
                          <div className="cmn-header__submenu-item-header">
                            <strong className="cmn-header__submenu-title">NOSSO PROPÓSITO</strong>
                            <ArrowRight className="cmn-header__submenu-arrow" size={14} aria-hidden="true" />
                          </div>
                          <p className="cmn-header__submenu-desc">
                            Conheça nossa missão e atuação.
                          </p>
                        </a>

                        <a
                          href="/nosso-proposito"
                          className="cmn-header__submenu-item cmn-header__submenu-item--featured"
                          role="menuitem"
                          onMouseEnter={() => prefetchRoute('/nosso-proposito')}
                          onFocus={() => prefetchRoute('/nosso-proposito')}
                          onClick={(e) => handleRouteNavigation(e, '/nosso-proposito')}
                        >
                          <div className="cmn-header__submenu-item-header">
                            <strong className="cmn-header__submenu-title">CONHEÇA O COLETIVO</strong>
                            <ArrowRight className="cmn-header__submenu-arrow" size={14} aria-hidden="true" />
                          </div>
                          <p className="cmn-header__submenu-desc">
                            Nossa história, missão, visão e valores.
                          </p>
                        </a>

                        <a
                          href="/impacto-reconhecimentos"
                          className="cmn-header__submenu-item cmn-header__submenu-item--featured"
                          role="menuitem"
                          onMouseEnter={() => prefetchRoute('/impacto-reconhecimentos')}
                          onFocus={() => prefetchRoute('/impacto-reconhecimentos')}
                          onClick={(e) => handleRouteNavigation(e, '/impacto-reconhecimentos')}
                        >
                          <div className="cmn-header__submenu-item-header">
                            <strong className="cmn-header__submenu-title">IMPACTO E RECONHECIMENTOS</strong>
                            <ArrowRight className="cmn-header__submenu-arrow" size={14} aria-hidden="true" />
                          </div>
                          <p className="cmn-header__submenu-desc">
                            Resultados, premiações e presença na mídia.
                          </p>
                        </a>
                      </div>
                    )}

                    {/* Submenu: Projetos (Reorganizado com todos os 9 projetos em 2 colunas) */}
                    {item.submenuKey === 'projetos' && (
                      <div
                        id="cmn-submenu-projetos"
                        className={`cmn-header__submenu cmn-header__submenu--projetos ${isOpen ? 'cmn-header__submenu--open' : ''
                          }`}
                        role="menu"
                        aria-label="Submenu Projetos"
                      >
                        <div className="cmn-header__submenu-bridge" aria-hidden="true" />

                        {/* Cabeçalho do Dropdown */}
                        <div className="cmn-header__proj-header">
                          <strong className="cmn-header__proj-badge">PROJETOS</strong>
                          <p className="cmn-header__proj-subdesc">Nossas iniciativas e frentes de ação.</p>
                        </div>

                        {/* Grade Editorial de 2 Colunas */}
                        <div className="cmn-header__proj-grid">
                          {PROJECT_GROUPS.map((group) => (
                            <div key={group.category} className="cmn-header__proj-group">
                              <span className="cmn-header__proj-group-title">{group.category}</span>
                              <ul className="cmn-header__proj-items-list">
                                {group.items.map((proj) => (
                                  <li key={proj.name}>
                                    <a
                                      href={proj.path}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="cmn-header__proj-item-link"
                                      role="menuitem"
                                      onClick={() => setOpenSubmenuKey(null)}
                                    >
                                      <span>{proj.name}</span>
                                      <ArrowUpRight size={12} className="cmn-header__proj-ext-icon" aria-hidden="true" />
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {/* Divisor Sutil */}
                        <div className="cmn-header__proj-divider" aria-hidden="true" />

                        {/* Rodapé / Ações Finais */}
                        <div className="cmn-header__proj-footer">
                          <a
                            href="/#projetos"
                            className="cmn-header__submenu-item"
                            role="menuitem"
                            onClick={(e) => handleAnchorNavigation(e, '#projetos')}
                          >
                            <div className="cmn-header__submenu-item-header">
                              <strong className="cmn-header__submenu-title">VER TODOS OS PROJETOS</strong>
                              <ArrowRight className="cmn-header__submenu-arrow" size={14} aria-hidden="true" />
                            </div>
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Submenu: Notícias */}
                    {item.submenuKey === 'noticias' && (
                      <div
                        id="cmn-submenu-noticias"
                        className={`cmn-header__submenu ${isOpen ? 'cmn-header__submenu--open' : ''
                          }`}
                        role="menu"
                        aria-label="Submenu Notícias"
                      >
                        <div className="cmn-header__submenu-bridge" aria-hidden="true" />

                        <a
                          href="/#noticias"
                          className="cmn-header__submenu-item"
                          role="menuitem"
                          onClick={(e) => handleAnchorNavigation(e, '#noticias')}
                        >
                          <div className="cmn-header__submenu-item-header">
                            <strong className="cmn-header__submenu-title">NOTÍCIAS</strong>
                            <ArrowRight className="cmn-header__submenu-arrow" size={14} aria-hidden="true" />
                          </div>
                          <p className="cmn-header__submenu-desc">
                            Projetos, encontros e histórias do território.
                          </p>
                        </a>

                        <a
                          href="/noticias"
                          className="cmn-header__submenu-item cmn-header__submenu-item--featured"
                          role="menuitem"
                          onMouseEnter={() => prefetchRoute('/noticias')}
                          onFocus={() => prefetchRoute('/noticias')}
                          onClick={(e) => handleRouteNavigation(e, '/noticias')}
                        >
                          <div className="cmn-header__submenu-item-header">
                            <strong className="cmn-header__submenu-title">NA MÍDIA</strong>
                            <ArrowRight className="cmn-header__submenu-arrow" size={14} aria-hidden="true" />
                          </div>
                          <p className="cmn-header__submenu-desc">
                            Clipping, matérias e reportagens completas.
                          </p>
                        </a>
                      </div>
                    )}
                  </li>
                )
              }

              // Links convencionais
              const hrefTarget = item.path || (isHome ? item.hash : `/${item.hash}`)

              return (
                <li key={item.label} className="cmn-header__nav-item">
                  <a
                    href={hrefTarget}
                    className={`cmn-header__nav-link ${isActive ? 'cmn-header__nav-link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={item.path ? () => prefetchRoute(item.path) : undefined}
                    onFocus={item.path ? () => prefetchRoute(item.path) : undefined}
                    onClick={(e) => handleNavClick(e, item)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Botão de Apoio (Desktop) - Pílula Editorial */}
        <a
          href={isHome ? '#apoie' : '/#apoie'}
          className="cmn-header__cta cmn-header__cta--desktop"
          aria-label="Apoie o Coletivo Mulheres Negras da Periferia"
          onClick={handleApoieClick}
        >
          <span className="cmn-header__cta-label">APOIE</span>
          <span className="cmn-header__cta-badge" aria-hidden="true">
            <ArrowUpRight className="cmn-header__cta-icon" strokeWidth={2.5} />
          </span>
        </a>

        {/* Botão Hamburger (Mobile) */}
        <button
          type="button"
          className="cmn-header__hamburger"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="cmn-header__hamburger-icon" aria-hidden="true" />
          ) : (
            <Menu className="cmn-header__hamburger-icon" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Backdrop para fechar o menu ao clicar fora */}
      <div
        className={`cmn-header__mobile-backdrop ${menuOpen ? 'cmn-header__mobile-backdrop--open' : ''
          }`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      {/* Menu Off-Canvas (Mobile Drawer) */}
      <nav
        id="mobile-navigation-drawer"
        className={`cmn-header__mobile-drawer ${menuOpen ? 'cmn-header__mobile-drawer--open' : ''
          }`}
        aria-label="Menu de Navegação Mobile"
        aria-hidden={!menuOpen}
      >
        <ul className="cmn-header__mobile-list">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHome && activeSection === item.hash) ||
              ((isPropositoPage || isImpactoPage) && item.hash === '#nosso-proposito') ||
              (isNoticiasPage && item.label === 'Notícias') ||
              (isTransparenciaPage && item.path === '/transparencia')

            // Itens Accordion Mobile ('Nosso Propósito' e 'Projetos')
            if (item.submenuKey) {
              const isAccordionOpen = mobileAccordionKey === item.submenuKey

              return (
                <li key={item.label} className="cmn-header__mobile-accordion">
                  <button
                    type="button"
                    className={`cmn-header__mobile-link cmn-header__mobile-link--accordion-toggle ${isActive ? 'cmn-header__mobile-link--active' : ''
                      }`}
                    onClick={() =>
                      setMobileAccordionKey((prev) => (prev === item.submenuKey ? null : item.submenuKey))
                    }
                    aria-expanded={isAccordionOpen}
                  >
                    <span>{item.label}</span>
                    {isAccordionOpen ? (
                      <Minus size={18} aria-hidden="true" />
                    ) : (
                      <Plus size={18} aria-hidden="true" />
                    )}
                  </button>

                  {/* Painel Expansível: Nosso Propósito */}
                  {item.submenuKey === 'proposito' && isAccordionOpen && (
                    <div className="cmn-header__mobile-accordion-panel">
                      <a
                        href="/#nosso-proposito"
                        className="cmn-header__mobile-sublink"
                        onClick={(e) => handleAnchorNavigation(e, '#nosso-proposito')}
                      >
                        <strong className="cmn-header__mobile-sublink-title">
                          Nosso Propósito
                        </strong>
                        <span className="cmn-header__mobile-sublink-desc">
                          Conheça nossa missão e atuação.
                        </span>
                      </a>
                      <a
                        href="/nosso-proposito"
                        className="cmn-header__mobile-sublink cmn-header__mobile-sublink--featured"
                        onClick={(e) => handleRouteNavigation(e, '/nosso-proposito')}
                      >
                        <strong className="cmn-header__mobile-sublink-title">
                          Conheça o Coletivo
                        </strong>
                        <span className="cmn-header__mobile-sublink-desc">
                          Nossa história, missão, visão e valores.
                        </span>
                      </a>
                      <a
                        href="/impacto-reconhecimentos"
                        className="cmn-header__mobile-sublink cmn-header__mobile-sublink--featured"
                        onClick={(e) => handleRouteNavigation(e, '/impacto-reconhecimentos')}
                      >
                        <strong className="cmn-header__mobile-sublink-title">
                          Impacto e Reconhecimentos
                        </strong>
                        <span className="cmn-header__mobile-sublink-desc">
                          Resultados, premiações e presença na mídia.
                        </span>
                      </a>
                    </div>
                  )}

                  {/* Painel Expansível: Projetos */}
                  {item.submenuKey === 'projetos' && isAccordionOpen && (
                    <div className="cmn-header__mobile-accordion-panel cmn-header__mobile-accordion-panel--projetos">
                      <div className="cmn-header__mobile-proj-list">
                        {PROJECT_GROUPS.flatMap((g) => g.items).map((proj) => (
                          <a
                            key={proj.name}
                            href={proj.path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cmn-header__mobile-sublink cmn-header__mobile-sublink--proj"
                            onClick={() => setMenuOpen(false)}
                          >
                            <strong className="cmn-header__mobile-sublink-title">
                              {proj.name}
                            </strong>
                            <ArrowUpRight size={13} className="cmn-header__mobile-proj-ext" aria-hidden="true" />
                          </a>
                        ))}
                      </div>

                      <div className="cmn-header__mobile-proj-sep" aria-hidden="true" />

                      <a
                        href="/#projetos"
                        className="cmn-header__mobile-sublink cmn-header__mobile-sublink--action"
                        onClick={(e) => handleAnchorNavigation(e, '#projetos')}
                      >
                        <strong className="cmn-header__mobile-sublink-title">
                          VER TODOS OS PROJETOS
                        </strong>
                        <span className="cmn-header__mobile-sublink-desc">
                          Acesse a visão geral de todos os projetos na Home.
                        </span>
                      </a>
                    </div>
                  )}

                  {/* Painel Expansível: Notícias */}
                  {item.submenuKey === 'noticias' && isAccordionOpen && (
                    <div className="cmn-header__mobile-accordion-panel">
                      <a
                        href="/#noticias"
                        className="cmn-header__mobile-sublink"
                        onClick={(e) => handleAnchorNavigation(e, '#noticias')}
                      >
                        <strong className="cmn-header__mobile-sublink-title">
                          Notícias
                        </strong>
                        <span className="cmn-header__mobile-sublink-desc">
                          Projetos, encontros e histórias do território.
                        </span>
                      </a>
                      <a
                        href="/noticias"
                        className="cmn-header__mobile-sublink cmn-header__mobile-sublink--featured"
                        onClick={(e) => handleRouteNavigation(e, '/noticias')}
                      >
                        <strong className="cmn-header__mobile-sublink-title">
                          Na Mídia
                        </strong>
                        <span className="cmn-header__mobile-sublink-desc">
                          Clipping, matérias e reportagens completas.
                        </span>
                      </a>
                    </div>
                  )}
                </li>
              )
            }

            const hrefTarget = item.path || (isHome ? item.hash : `/${item.hash}`)

            return (
              <li key={item.label}>
                <a
                  href={hrefTarget}
                  className={`cmn-header__mobile-link ${isActive ? 'cmn-header__mobile-link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* CTA Mobile em destaque */}
        <div className="cmn-header__mobile-cta-wrapper">
          <a
            href={isHome ? '#apoie' : '/#apoie'}
            className="cmn-header__cta cmn-header__cta--mobile"
            aria-label="Apoie o Coletivo Mulheres Negras da Periferia"
            onClick={handleApoieClick}
          >
            <span className="cmn-header__cta-label">APOIE</span>
            <span className="cmn-header__cta-badge" aria-hidden="true">
              <ArrowUpRight className="cmn-header__cta-icon" strokeWidth={2.5} />
            </span>
          </a>
        </div>
      </nav>
    </header>
  )
}
