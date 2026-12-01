import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Tambor de Crioula Filhas de São Benedito
import tamborHeroImg from '../assets/projetos/tambor_de_crioula/tambor-rio.jpg'
import tamborRodaImg from '../assets/projetos/tambor_de_crioula/tambor-de-crioula1.jpeg'
import tamborDanca2Img from '../assets/projetos/tambor_de_crioula/tambor-de-crioula2.jpg'
import tamborDanca4Img from '../assets/projetos/tambor_de_crioula/tambor-de-crioula4.jpg'
import juFundadoraImg from '../assets/projetos/tambor_de_crioula/ju-fundadora-tambor.png'
import videoTambor from '../assets/projetos/tambor_de_crioula/video_tambor.mp4'

import './TamborDeCrioula.css'

/**
 * Itens da Galeria Uniforme (todos com proporção 4/3 e legendas externas abaixo)
 */
const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: tamborDanca2Img,
    alt: 'Coreira em giro com saia florida durante apresentação do Tambor de Crioula',
    tag: 'A DANÇA',
    caption: 'O giro, a força e a expressão corporal das coreiras',
  },
  {
    id: 'gal-2',
    src: tamborDanca4Img,
    alt: 'Momento de abraço e sorriso entre coreiras do Tambor de Crioula',
    tag: 'AFETO',
    caption: 'Celebração e continuidade ancestral entre gerações',
  },
  {
    id: 'gal-3',
    src: tamborRodaImg,
    alt: 'Roda da Sexta do Tambor com cantadeiras e coureiros no Quintal Cultural',
    tag: 'RODA ABERTA',
    caption: 'Vivência comunitária no Quintal Cultural da Casa das Pretas',
  },
]

export default function TamborDeCrioula() {
  const [activeImage, setActiveImage] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    document.title = 'Tambor de Crioula Filhas de São Benedito • Coletivo Mulheres Negras da Periferia'
  }, [])

  // Gerenciamento de teclado para acessibilidade do Lightbox (ESC fecha o modal)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveImage(null)
      }
    }
    if (activeImage) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeImage])

  return (
    <div className="cmn-page-tambor">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-tambor-hero" aria-label="Apresentação do Tambor de Crioula Filhas de São Benedito">
        <div className="cmn-tambor-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-tambor-hero__content">
              {/* Eyebrow */}
              <div className="cmn-tambor-hero__eyebrow">
                <span>CULTURA & ANCESTRALIDADE</span>
                <svg
                  className="cmn-tambor-hero__wave"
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
              <h1 className="cmn-tambor-hero__title">
                Tambor de Crioula<br />
                <span className="cmn-tambor-hero__title-highlight">Filhas de São Benedito</span>
              </h1>

              {/* Texto Curto */}
              <p className="cmn-tambor-hero__lead">
                Uma vivência de memória, devoção, resistência e continuidade da cultura popular maranhense.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-tambor-hero__meta">
                <span className="cmn-tambor-hero__meta-pill">DESDE 2021</span>
                <span className="cmn-tambor-hero__meta-dot">•</span>
                <span>COROADINHO</span>
                <span className="cmn-tambor-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#historia" className="cmn-tambor-hero__anchor" aria-label="Rolar para a história do projeto">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-tambor-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-tambor-hero__media">
              <div className="cmn-tambor-hero__image-frame">
                <img
                  src={tamborHeroImg}
                  alt="Integrantes do Tambor de Crioula Filhas de São Benedito com saias florais e imagens de São Benedito"
                  className="cmn-tambor-hero__image"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. HISTÓRIA DO TAMBOR (Logo após o Hero)
          ============================================================ */}
      <section id="historia" className="cmn-tambor-historia" aria-label="História do Tambor de Crioula">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-historia__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-tambor-historia__left">
              <span className="cmn-tambor-section-badge">NOSSA HISTÓRIA</span>
              <h2 className="cmn-tambor-historia__title">
                Uma tradição que<br />
                atravessa gerações.
              </h2>
              <div className="cmn-tambor-historia__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-tambor-historia__right">
              <p className="cmn-tambor-historia__paragraph">
                O Tambor de Crioula Filhas de São Benedito surge em 2021, sendo uma das vivências culturais do Centro Cultural Casa das Pretas, em louvor a São Benedito, santo protetor dos negros. Tem como intuito a manutenção desta manifestação cultural e ancestral local, sendo lastro para as próximas gerações.
              </p>

              <p className="cmn-tambor-historia__paragraph">
                Ao mesmo tempo, propõe uma jornada de reconexão com nossas raízes através da história e dos sentidos da cultura do povo negro, realizando rodas e oficinas de Tambor de Crioula como forma de divulgar a cultura popular do Maranhão e a devoção a São Benedito.
              </p>

              <p className="cmn-tambor-historia__paragraph cmn-tambor-historia__paragraph--highlight">
                A cultura é política. Esta iniciativa é também uma forma de resistência contra o apagamento étnico-cultural da população negra e periférica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. QUEM FAZ ACONTECER - JÚ DO COROADINHO
          ============================================================ */}
      <section className="cmn-tambor-fundadora" aria-label="Quem faz acontecer: Jú do Coroadinho">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-fundadora__grid">
            {/* Coluna Esquerda: Card Completo da Fundadora */}
            <div className="cmn-tambor-fundadora__media-col">
              <div className="cmn-tambor-fundadora__frame">
                <img
                  src={juFundadoraImg}
                  alt="Jú do Coroadinho (Juliana Costa), fundadora do Tambor de Crioula Filhas de São Benedito"
                  className="cmn-tambor-fundadora__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Factual e Biográfico */}
            <div className="cmn-tambor-fundadora__content-col">
              <span className="cmn-tambor-section-badge">QUEM FAZ ACONTECER</span>
              <h2 className="cmn-tambor-fundadora__title">Jú do Coroadinho</h2>
              <p className="cmn-tambor-fundadora__role">
                Fundadora do Tambor de Crioula Filhas de São Benedito
              </p>

              <div className="cmn-tambor-fundadora__text">
                <p>
                  Liderança comunitária, articuladora cultural e fundadora da Casa das Pretas e do Tambor de Crioula Filhas de São Benedito, Juliana Costa (Jú do Coroadinho) dedica sua trajetória ao fortalecimento, protagonismo e emancipação de meninas e mulheres negras da periferia de São Luís do Maranhão.
                </p>
                <p>
                  Por meio do resgate ancestral, do canto, da dança e da fé em São Benedito, Jú lidera a transmissão de saberes tradicionais, promovendo cidadania, dignidade e resistência cultural no território do Coroadinho.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. SEXTA DO TAMBOR / COMO ACONTECE
          ============================================================ */}
      <section className="cmn-tambor-sexta" aria-label="Vivência da Sexta do Tambor">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-sexta__grid">
            {/* Coluna Esquerda: Fotografia da Vivência */}
            <div className="cmn-tambor-sexta__media-col">
              <div className="cmn-tambor-sexta__image-frame">
                <img
                  src={tamborRodaImg}
                  alt="Roda da Sexta do Tambor de Crioula no Quintal Cultural da Casa das Pretas"
                  className="cmn-tambor-sexta__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Informações e Dinâmica */}
            <div className="cmn-tambor-sexta__content-col">
              <span className="cmn-tambor-section-badge">VIVÊNCIA ABERTA AO TERRITÓRIO</span>
              <h2 className="cmn-tambor-sexta__title">Sexta do Tambor</h2>

              <div className="cmn-tambor-sexta__text-block">
                <p>
                  Acontece toda última sexta-feira de cada mês, às 18h, no Quintal Cultural da Casa das Pretas, buscando envolver as integrantes do Tambor em um momento celebrativo e de vivas a São Benedito.
                </p>
                <p>
                  Em formato de roda aberta, a vivência propõe integrar toda a comunidade interessada, convidando-a a participar e experimentar a profundidade do canto, do toque e da dança do Tambor de Crioula, patrimônio cultural.
                </p>
              </div>

              {/* Faixa Informativa Segmentada Compacta */}
              <div className="cmn-tambor-sexta__info-strip">
                <div className="cmn-tambor-sexta__info-col cmn-tambor-sexta__info-col--local">
                  <span>QUINTAL CULTURAL DA CASA DAS PRETAS</span>
                </div>
                <div className="cmn-tambor-sexta__info-col cmn-tambor-sexta__info-col--data">
                  <span>ÚLTIMA SEXTA DO MÊS</span>
                </div>
                <div className="cmn-tambor-sexta__info-col cmn-tambor-sexta__info-col--hora">
                  <span>18H</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAIXA CULTURAL DISCRETA
          ============================================================ */}
      <section className="cmn-tambor-faixa" aria-label="Pilares do Tambor">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-faixa__track">
            <span className="cmn-tambor-faixa__word">CULTURA</span>
            <span className="cmn-tambor-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-faixa__word">ANCESTRALIDADE</span>
            <span className="cmn-tambor-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-faixa__word">DEVOÇÃO</span>
            <span className="cmn-tambor-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-faixa__word">RESISTÊNCIA</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. GALERIA UNIFORME (3 Colunas, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-tambor-galeria" aria-label="Galeria de Vivências">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-galeria__header">
            <span className="cmn-tambor-section-badge">MEMÓRIAS & VIVÊNCIAS</span>
            <h2 className="cmn-tambor-galeria__title">
              O canto, o toque e a dança em comunidade.
            </h2>
            <p className="cmn-tambor-galeria__subtitle">
              Registros da expressividade ancestral e dos encontros que mantêm a tradição viva.
            </p>
          </div>

          {/* Grade Uniforme de 3 Colunas */}
          <div className="cmn-tambor-galeria__grid">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="cmn-tambor-galeria__item"
                onClick={() => setActiveImage(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                aria-label={`Abrir imagem: ${item.tag}`}
              >
                {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                <div className="cmn-tambor-galeria__img-wrap">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="cmn-tambor-galeria__img"
                    loading="lazy"
                  />
                </div>

                {/* Legenda Discreta Abaixo da Imagem */}
                <div className="cmn-tambor-galeria__caption-box">
                  <span className="cmn-tambor-galeria__tag">{item.tag}</span>
                  <p className="cmn-tambor-galeria__caption-text">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal Acessível */}
      {activeImage && (
        <div
          className="cmn-tambor-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-tambor-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-tambor-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-tambor-lightbox__image"
            />
            <div className="cmn-tambor-lightbox__info">
              <span className="cmn-tambor-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-tambor-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          6. VÍDEO
          ============================================================ */}
      <section className="cmn-tambor-video" aria-label="Vídeo do Tambor de Crioula">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-video__header">
            <span className="cmn-tambor-section-badge">EM MOVIMENTO</span>
            <h2 className="cmn-tambor-video__title">
              O Tambor se vive<br />
              no corpo e no território.
            </h2>
          </div>

          <div className="cmn-tambor-video__frame">
            <video
              ref={videoRef}
              src={videoTambor}
              poster={tamborDanca2Img}
              controls
              playsInline
              preload="metadata"
              className="cmn-tambor-video__player"
              aria-label="Vídeo do grupo Tambor de Crioula Filhas de São Benedito"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          7. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-tambor-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-cta__content">
            <h2 className="cmn-tambor-cta__quote">
              Cultura que permanece<br />
              porque <span className="cmn-tambor-cta__highlight">continua sendo vivida.</span>
            </h2>

            <Link
              to="/#projetos"
              className="cmn-tambor-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-tambor-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
