import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Tambor de Crioula Mirim Filhas de São Benedito
import mirimHeroImg from '../assets/projetos/tambor_de_crioulamirim/mirim2.jpg'
import mirimGrupoImg from '../assets/projetos/tambor_de_crioulamirim/Cópia de IMG_3654.jpg'
import mirimToqueImg from '../assets/projetos/tambor_de_crioulamirim/mirim1.jpg'
import mirimDancaImg from '../assets/projetos/tambor_de_crioulamirim/mirim3.jpg'
import videoTamborMirim from '../assets/projetos/tambor_de_crioulamirim/video-tambor.mp4'

import './TamborDeCrioulaMirim.css'

/**
 * Itens da Galeria Uniforme do Tambor Mirim (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'mirim-gal-1',
    src: mirimDancaImg,
    alt: 'Coreira mirim em movimento de dança com saia estampada florida',
    tag: 'A DANÇA',
    caption: 'Expressão, ritmo e o encanto do giro das pequenas coreiras',
  },
  {
    id: 'mirim-gal-2',
    src: mirimToqueImg,
    alt: 'Jovens e crianças tocando a parelha de tambores de crioula',
    tag: 'O TOQUE',
    caption: 'O aprendizado da parelha de tambores e a força do ritmo ancestral',
  },
  {
    id: 'mirim-gal-3',
    src: mirimGrupoImg,
    alt: 'Grupo de crianças e jovens do Tambor Mirim reunidos com Jú do Coroadinho',
    tag: 'COLETIVIDADE',
    caption: 'Crianças e jovens reunidos celebrando a identidade e o território',
  },
  {
    id: 'mirim-gal-4',
    src: mirimHeroImg,
    alt: 'Roda completa do Tambor de Crioula Mirim em praça pública com coureiros e coreiras',
    tag: 'RODA MIRIM',
    caption: 'Vivência comunitária e louvor a São Benedito no espaço público',
  },
]

export default function TamborDeCrioulaMirim() {
  const [activeImage, setActiveImage] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    document.title = 'Tambor de Crioula Mirim Filhas de São Benedito • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-tambor-mirim">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-tambor-mirim-hero" aria-label="Apresentação do Tambor de Crioula Mirim Filhas de São Benedito">
        <div className="cmn-tambor-mirim-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-tambor-mirim-hero__content">
              {/* Eyebrow */}
              <div className="cmn-tambor-mirim-hero__eyebrow">
                <span>CULTURA & ANCESTRALIDADE</span>
                <svg
                  className="cmn-tambor-mirim-hero__wave"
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
              <h1 className="cmn-tambor-mirim-hero__title">
                Tambor de Crioula Mirim<br />
                <span className="cmn-tambor-mirim-hero__title-highlight">Filhas de São Benedito</span>
              </h1>

              {/* Texto Curto */}
              <p className="cmn-tambor-mirim-hero__lead">
                Uma vivência de formação, pertencimento e transmissão de saberes para crianças e adolescentes do território.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-tambor-mirim-hero__meta">
                <span className="cmn-tambor-mirim-hero__meta-pill">COROADINHO</span>
                <span className="cmn-tambor-mirim-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#historia" className="cmn-tambor-mirim-hero__anchor" aria-label="Rolar para a história do projeto">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-tambor-mirim-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-tambor-mirim-hero__media">
              <div className="cmn-tambor-mirim-hero__image-frame">
                <img
                  src={mirimHeroImg}
                  alt="Roda do Tambor de Crioula Mirim Filhas de São Benedito com coreiras de saias florais amarelas e coureiros"
                  className="cmn-tambor-mirim-hero__image"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. HISTÓRIA DO TAMBOR MIRIM (Logo após o Hero)
          ============================================================ */}
      <section id="historia" className="cmn-tambor-mirim-historia" aria-label="História do Tambor de Crioula Mirim">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-historia__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-tambor-mirim-historia__left">
              <span className="cmn-tambor-mirim-badge">NOSSA HISTÓRIA</span>
              <h2 className="cmn-tambor-mirim-historia__title">
                Saberes que passam<br />
                de geração em geração.
              </h2>
              <div className="cmn-tambor-mirim-historia__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-tambor-mirim-historia__right">
              <p className="cmn-tambor-mirim-historia__paragraph">
                O Tambor de Crioula Mirim Filhas de São Benedito nasce como uma vivência de transmissão cultural voltada para crianças e adolescentes do território, aproximando novas gerações da dança, do canto, do toque e da ancestralidade presentes no Tambor de Crioula.
              </p>

              <p className="cmn-tambor-mirim-historia__paragraph">
                Por meio das atividades, as crianças vivenciam não apenas os movimentos e ritmos dessa manifestação cultural, mas também valores ligados à memória, ao pertencimento, à coletividade e à valorização da cultura negra maranhense.
              </p>

              <p className="cmn-tambor-mirim-historia__paragraph cmn-tambor-mirim-historia__paragraph--highlight">
                A iniciativa fortalece a continuidade do Tambor de Crioula como patrimônio vivo, criando espaços para que saberes ancestrais sejam compartilhados, aprendidos e mantidos pelas novas gerações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. QUEM APRENDE, QUEM ENSINA / ENCONTRO DE GERAÇÕES
          ============================================================ */}
      <section className="cmn-tambor-mirim-encontro" aria-label="Quem aprende, quem ensina: encontro de gerações">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-encontro__grid">
            {/* Coluna Esquerda: Fotografia da Vivência Coletiva */}
            <div className="cmn-tambor-mirim-encontro__media-col">
              <div className="cmn-tambor-mirim-encontro__frame">
                <img
                  src={mirimGrupoImg}
                  alt="Jú do Coroadinho com crianças e adolescentes do Tambor de Crioula Mirim Filhas de São Benedito"
                  className="cmn-tambor-mirim-encontro__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Factual e Comunitário */}
            <div className="cmn-tambor-mirim-encontro__content-col">
              <span className="cmn-tambor-mirim-badge">QUEM APRENDE, QUEM ENSINA</span>
              <h2 className="cmn-tambor-mirim-encontro__title">Uma roda feita<br />entre gerações.</h2>
              <p className="cmn-tambor-mirim-encontro__role">
                Transmissão de saberes e protagonismo infantojuvenil
              </p>

              <div className="cmn-tambor-mirim-encontro__text">
                <p>
                  No Tambor de Crioula Mirim Filhas de São Benedito, o aprendizado acontece no encontro e na convivência. Crianças e adolescentes compartilham a roda ao lado de lideranças, coreiras e mestres do território, absorvendo o ritmo dos tambores, as cantigas tradicionais e a postura da dança em um ambiente de afeto, escuta e valorização mútua.
                </p>
                <p>
                  Essa troca contínua entre quem ensina e quem aprende fortalece os laços com a comunidade e constrói um sentimento profundo de pertencimento, garantindo que o legado cultural seja abraçado com orgulho pelas futuras guardiãs e guardiões da manifestação.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FORMAÇÃO / COMO ACONTECE
          ============================================================ */}
      <section className="cmn-tambor-mirim-formacao" aria-label="Formação e continuidade da tradição">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-formacao__grid">
            {/* Coluna Esquerda: Fotografia da Formação do Toque */}
            <div className="cmn-tambor-mirim-formacao__media-col">
              <div className="cmn-tambor-mirim-formacao__image-frame">
                <img
                  src={mirimToqueImg}
                  alt="Jovens aprendendo e executando o toque dos tambores de crioula"
                  className="cmn-tambor-mirim-formacao__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Informações e Dinâmica Formativa */}
            <div className="cmn-tambor-mirim-formacao__content-col">
              <span className="cmn-tambor-mirim-badge">FORMAÇÃO & CONTINUIDADE</span>
              <h2 className="cmn-tambor-mirim-formacao__title">Aprender vivendo<br />a tradição.</h2>

              <div className="cmn-tambor-mirim-formacao__text-block">
                <p>
                  As vivências aproximam meninas e meninos da riqueza do Tambor de Crioula por meio da prática direta, abordando o toque dos instrumentos da parelha, a cadência do canto, a gestualidade da punga e os giros das saias.
                </p>
                <p>
                  Cada encontro integra técnica, memória e ancestralidade, permitindo que as crianças compreendam o contexto histórico de resistência da manifestação afro-maranhense e vivenciem a cultura popular como elemento de expressão e cidadania.
                </p>
              </div>

              {/* Faixa Informativa Compacta */}
              <div className="cmn-tambor-mirim-formacao__info-strip">
                <div className="cmn-tambor-mirim-formacao__info-col">
                  <span>TOQUE DOS TAMBORES</span>
                </div>
                <div className="cmn-tambor-mirim-formacao__info-col">
                  <span>CANTO & DANÇA</span>
                </div>
                <div className="cmn-tambor-mirim-formacao__info-col">
                  <span>MEMÓRIA & ANCESTRALIDADE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAIXA CULTURAL DISCRETA
          ============================================================ */}
      <section className="cmn-tambor-mirim-faixa" aria-label="Pilares do Tambor Mirim">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-faixa__track">
            <span className="cmn-tambor-mirim-faixa__word">INFÂNCIA</span>
            <span className="cmn-tambor-mirim-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-mirim-faixa__word">ANCESTRALIDADE</span>
            <span className="cmn-tambor-mirim-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-mirim-faixa__word">TRANSMISSÃO</span>
            <span className="cmn-tambor-mirim-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-mirim-faixa__word">CONTINUIDADE</span>
            <span className="cmn-tambor-mirim-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-tambor-mirim-faixa__word">PERTENCIMENTO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. GALERIA UNIFORME (2 × 2, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-tambor-mirim-galeria" aria-label="Galeria de Vivências do Tambor Mirim">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-galeria__wrapper">
            <div className="cmn-tambor-mirim-galeria__header">
              <span className="cmn-tambor-mirim-badge">MEMÓRIAS & VIVÊNCIAS</span>
              <h2 className="cmn-tambor-mirim-galeria__title">
                O canto, o toque e a dança em comunidade.
              </h2>
              <p className="cmn-tambor-mirim-galeria__subtitle">
                Registros da expressividade ancestral e dos encontros que mantêm a tradição viva.
              </p>
            </div>

            {/* Grade Uniforme de 2 × 2 Colunas */}
            <div className="cmn-tambor-mirim-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-tambor-mirim-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-tambor-mirim-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-tambor-mirim-galeria__img"
                      loading="lazy"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-tambor-mirim-galeria__caption-box">
                    <span className="cmn-tambor-mirim-galeria__tag">{item.tag}</span>
                    <p className="cmn-tambor-mirim-galeria__caption-text">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal Acessível */}
      {activeImage && (
        <div
          className="cmn-tambor-mirim-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-tambor-mirim-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-tambor-mirim-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-tambor-mirim-lightbox__image"
            />
            <div className="cmn-tambor-mirim-lightbox__info">
              <span className="cmn-tambor-mirim-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-tambor-mirim-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          6. VÍDEO
          ============================================================ */}
      <section className="cmn-tambor-mirim-video" aria-label="Vídeo do Tambor de Crioula Mirim">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-video__header">
            <span className="cmn-tambor-mirim-badge">EM MOVIMENTO</span>
            <h2 className="cmn-tambor-mirim-video__title">
              A tradição continua<br />
              em cada nova geração.
            </h2>
          </div>

          <div className="cmn-tambor-mirim-video__frame">
            <video
              ref={videoRef}
              src={videoTamborMirim}
              poster={mirimDancaImg}
              controls
              playsInline
              preload="metadata"
              className="cmn-tambor-mirim-video__player"
              aria-label="Vídeo das apresentações do Tambor de Crioula Mirim Filhas de São Benedito"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          7. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-tambor-mirim-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-tambor-mirim-cta__content">
            <h2 className="cmn-tambor-mirim-cta__quote">
              A tradição continua<br />
              quando encontra <span className="cmn-tambor-mirim-cta__highlight">novas gerações.</span>
            </h2>

            <Link
              to="/#projetos"
              className="cmn-tambor-mirim-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-tambor-mirim-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
