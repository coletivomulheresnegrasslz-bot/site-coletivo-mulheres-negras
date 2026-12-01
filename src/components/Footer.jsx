import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import logomarca from '../assets/logomarca.png'
import './Footer.css'

/**
 * Ícone YouTube - SVG sólido de alta nitidez
 */
function YoutubeIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  )
}

/**
 * Ícone Instagram - SVG sólido de alta nitidez
 */
function InstagramIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  )
}

/**
 * Coluna Explore: Navegação Primária
 */
const EXPLORE_LINKS = [
  { label: 'Nosso Propósito', href: '/#nosso-proposito' },
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Território', href: '/#territorio' },
  { label: 'Notícias', href: '/#noticias' },
]

/**
 * Coluna Institucional: Subpáginas e Páginas Oficiais
 */
const INSTITUTIONAL_LINKS = [
  { label: 'Conheça o Coletivo', to: '/nosso-proposito' },
  { label: 'Impacto e Reconhecimentos', to: '/impacto-reconhecimentos' },
  { label: 'Na Mídia', to: '/noticias' },
  { label: 'Transparência', to: '/transparencia' },
]

/**
 * Redes Sociais
 */
const SOCIAL_LINKS = [
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@coletivomulheresnegrasdape7438',
    Icon: YoutubeIcon,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/coletivo.mulheresnegras/',
    Icon: InstagramIcon,
  },
]

/**
 * ============================================================
 * COMPONENTE FOOTER - FAIXA INSTITUCIONAL ALINHADA (4 COLUNAS)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 * [ MARCA & REDES ]  [ EXPLORE ]  [ INSTITUCIONAL ]  [ CONTATO ]
 * ============================================================
 */
export default function Footer() {
  return (
    <footer className="cmn-footer" role="contentinfo">
      <div className="cmn-footer__container">
        <div className="cmn-footer__main">
          {/* Coluna 1: Marca & Redes Sociais */}
          <div className="cmn-footer__brand">
            <Link
              to="/"
              className="cmn-footer__logo-link"
              aria-label="Página inicial do Coletivo Mulheres Negras da Periferia"
            >
              <img
                src={logomarca}
                alt="Coletivo Mulheres Negras da Periferia"
                className="cmn-footer__logo"
              />
            </Link>

            <div className="cmn-footer__social" aria-label="Redes sociais">
              {SOCIAL_LINKS.map(({ id, label, url, Icon }) => (
                <a
                  key={id}
                  href={url}
                  className="cmn-footer__social-link"
                  target={url !== '#' ? '_blank' : undefined}
                  rel={url !== '#' ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                >
                  <Icon className="cmn-footer__social-icon" />
                </a>
              ))}
            </div>
          </div>

          {/* Coluna 2: Explore */}
          <nav className="cmn-footer__column" aria-label="Seção Explore">
            <h3 className="cmn-footer__column-title">EXPLORE</h3>
            <div className="cmn-footer__links-list">
              {EXPLORE_LINKS.map((link) => (
                <a key={link.label} href={link.href} className="cmn-footer__link">
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Coluna 3: Institucional */}
          <nav className="cmn-footer__column" aria-label="Seção Institucional">
            <h3 className="cmn-footer__column-title">INSTITUCIONAL</h3>
            <div className="cmn-footer__links-list">
              {INSTITUTIONAL_LINKS.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="cmn-footer__link"
                    onMouseEnter={() => prefetchRoute(link.to)}
                    onFocus={() => prefetchRoute(link.to)}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href} className="cmn-footer__link">
                    {link.label}
                  </a>
                )
              )}
            </div>
          </nav>

          {/* Coluna 4: Contato & Sede */}
          <div className="cmn-footer__column cmn-footer__column--contact" aria-label="Contato e endereço">
            <h3 className="cmn-footer__column-title">CONTATO</h3>
            <div className="cmn-footer__contact-list">
              <address className="cmn-footer__contact-item">
                <MapPin size={14} className="cmn-footer__contact-icon" aria-hidden="true" />
                <span>
                  <strong className="cmn-footer__contact-strong">Sede:</strong> Av. José Sarney, nº 1, Bom Jesus
                  <br />
                  São Luís, MA • CEP: 65044-520
                </span>
              </address>

              <a
                href="https://wa.me/5598970068832"
                className="cmn-footer__contact-item cmn-footer__contact-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone size={13} className="cmn-footer__contact-icon" aria-hidden="true" />
                <span>+55 (98) 97006-8832</span>
              </a>

              <a
                href="mailto:coletivomulheresnegras10@gmail.com"
                className="cmn-footer__contact-item cmn-footer__contact-link"
              >
                <Mail size={13} className="cmn-footer__contact-icon" aria-hidden="true" />
                <span>coletivomulheresnegras10@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Faixa Inferior: Copyright centralizado */}
        <div className="cmn-footer__bottom">
          <p className="cmn-footer__copyright">
            © {new Date().getFullYear()} Coletivo Mulheres Negras da Periferia
          </p>
        </div>
      </div>
    </footer>
  )
}
