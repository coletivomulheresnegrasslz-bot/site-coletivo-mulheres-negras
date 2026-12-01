import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Cine Coroadinho (Somente Fotografias)
import cineHeroImg from '../assets/projetos/cine-coroadinho/cine3.jpg'
import cineEncontroImg from '../assets/projetos/cine-coroadinho/cine2.jpg'
import cineExpImg from '../assets/projetos/cine-coroadinho/cine1.jpg'
import cineEquipeImg from '../assets/projetos/cine-coroadinho/equipe.jpg'

import './CineCoroadinho.css'

/**
 * Itens da Galeria Uniforme do Cine Coroadinho (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'cine-gal-1',
    src: cineHeroImg,
    alt: 'Sessão noturna do Cine Coroadinho com o público reunido assistindo à exibição ao ar livre',
    tag: 'SESSÃO ABERTA',
    caption: 'Exibição comunitária e ocupação do espaço público.',
  },
  {
    id: 'cine-gal-2',
    src: cineEncontroImg,
    alt: 'Comunidade reunida em frente à tela de projeção do Cine Coroadinho',
    tag: 'PÚBLICO & TELA',
    caption: 'Comunidade reunida compartilhando experiências audiovisuais.',
  },
  {
    id: 'cine-gal-3',
    src: cineExpImg,
    alt: 'Participante sorridente segurando saquinho personalizado do Cine Coroadinho',
    tag: 'AFETO & VIVÊNCIA',
    caption: 'Momentos de acolhimento e celebração coletiva.',
  },
  {
    id: 'cine-gal-4',
    src: cineEquipeImg,
    alt: 'Equipe e articuladores do Cine Coroadinho reunidos sob a faixa institucional',
    tag: 'COLETIVIDADE',
    caption: 'Equipe e articuladores que realizam o projeto no território.',
  },
]

export default function CineCoroadinho() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    document.title = 'Cine Coroadinho • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-cine">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-cine-hero" aria-label="Apresentação do Projeto Cine Coroadinho">
        <div className="cmn-cine-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-cine-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-cine-hero__content">
              {/* Eyebrow */}
              <div className="cmn-cine-hero__eyebrow">
                <span>CULTURA & COMUNICAÇÃO</span>
                <svg
                  className="cmn-cine-hero__wave"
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
              <h1 className="cmn-cine-hero__title">
                Cine<br />Coroadinho
              </h1>

              {/* Texto de Apoio */}
              <p className="cmn-cine-hero__desc">
                Cinema, encontro e comunicação como ferramentas para fortalecer vínculos, ampliar repertórios e valorizar as histórias do território.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-cine-hero__meta">
                <span className="cmn-cine-hero__meta-pill">COROADINHO</span>
                <span className="cmn-cine-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#historia" className="cmn-cine-hero__anchor" aria-label="Rolar para sobre a história do Cine Coroadinho">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-cine-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-cine-hero__media">
              <div className="cmn-cine-hero__image-frame">
                <img
                  src={cineHeroImg}
                  alt="Faixa iluminada do Cine Coroadinho com a comunidade reunida assistindo ao filme"
                  className="cmn-cine-hero__image"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. NOSSA HISTÓRIA (Logo após o Hero)
          ============================================================ */}
      <section id="historia" className="cmn-cine-historia" aria-label="História do Cine Coroadinho">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-historia__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-cine-historia__left">
              <span className="cmn-cine-badge">NOSSA HISTÓRIA</span>
              <h2 className="cmn-cine-historia__title">
                Cinema que nasce<br />
                do território.
              </h2>
              <div className="cmn-cine-historia__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-cine-historia__right">
              <p className="cmn-cine-historia__paragraph">
                O Cine Coroadinho é uma iniciativa cultural que aproxima o audiovisual da comunidade e transforma o cinema em espaço de encontro, convivência e troca.
              </p>

              <p className="cmn-cine-historia__paragraph">
                Por meio de sessões e atividades realizadas no território, o projeto amplia o acesso a produções audiovisuais e cria oportunidades para que crianças, jovens, mulheres e famílias compartilhem experiências culturais dentro da própria comunidade.
              </p>

              <p className="cmn-cine-historia__paragraph">
                Mais do que assistir a um filme, cada sessão também é uma oportunidade de ocupar o espaço coletivo, fortalecer vínculos e reconhecer o território como lugar de cultura, produção de conhecimento e construção de narrativas.
              </p>

              <p className="cmn-cine-historia__paragraph cmn-cine-historia__paragraph--highlight">
                “Cultura também é poder contar e reconhecer nossas próprias histórias.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. CINEMA COMO ENCONTRO (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-cine-encontro" aria-label="Cinema como encontro no território">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-encontro__grid">
            {/* Coluna Esquerda: Fotografia de Sessão Comunitária */}
            <div className="cmn-cine-encontro__media-col">
              <div className="cmn-cine-encontro__image-frame">
                <img
                  src={cineEncontroImg}
                  alt="Tela de projeção e público reunido em cadeiras durante a sessão do Cine Coroadinho"
                  className="cmn-cine-encontro__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-cine-encontro__content-col">
              <span className="cmn-cine-badge">CINEMA & TERRITÓRIO</span>
              <h2 className="cmn-cine-encontro__title">
                Uma tela que<br />também vira encontro.
              </h2>

              <div className="cmn-cine-encontro__text-block">
                <p>
                  As sessões do Cine Coroadinho criam momentos de convivência e acesso à cultura dentro do próprio território.
                </p>
                <p>
                  A experiência coletiva de assistir a um filme aproxima pessoas, estimula conversas e transforma espaços comunitários em lugares de circulação de ideias, histórias e afetos.
                </p>
                <p>
                  O cinema deixa de ser apenas uma experiência individual diante da tela e passa a fazer parte da vida comunitária.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FAIXA EDITORIAL (Compacta & Discreta)
          ============================================================ */}
      <section className="cmn-cine-faixa" aria-label="Pilares do Cine Coroadinho">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-faixa__track">
            <span className="cmn-cine-faixa__word">CINEMA</span>
            <span className="cmn-cine-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cine-faixa__word">TERRITÓRIO</span>
            <span className="cmn-cine-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cine-faixa__word">CULTURA</span>
            <span className="cmn-cine-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cine-faixa__word">COMUNICAÇÃO</span>
            <span className="cmn-cine-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cine-faixa__word">ENCONTRO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. EXPERIÊNCIA DO CINE (Texto à Esquerda / Imagem à Direita)
          ============================================================ */}
      <section className="cmn-cine-experiencia" aria-label="Experiência coletiva do Cine Coroadinho">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-experiencia__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-cine-experiencia__content-col">
              <span className="cmn-cine-badge">EXPERIÊNCIA COLETIVA</span>
              <h2 className="cmn-cine-experiencia__title">
                Histórias que<br />aproximam pessoas.
              </h2>

              <div className="cmn-cine-experiencia__text-block">
                <p>
                  Cada sessão cria uma experiência compartilhada. A tela reúne diferentes gerações e abre espaço para novas referências, conversas e formas de enxergar o mundo.
                </p>
                <p>
                  Ao levar o audiovisual para dentro da comunidade, o Cine Coroadinho contribui para democratizar o acesso à cultura e reafirma que as periferias também são espaços de criação, memória e produção cultural.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Imagem de Afeto e Vivência */}
            <div className="cmn-cine-experiencia__media-col">
              <div className="cmn-cine-experiencia__image-frame">
                <img
                  src={cineExpImg}
                  alt="Participante sorridente exibindo saquinho de pipoca exclusivo do Cine Coroadinho"
                  className="cmn-cine-experiencia__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. QUEM FAZ ACONTECER (Dimensão Coletiva)
          ============================================================ */}
      <section className="cmn-cine-equipe" aria-label="Quem faz o Cine Coroadinho acontecer">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-equipe__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-cine-equipe__content-col">
              <span className="cmn-cine-badge">QUEM FAZ ACONTECER</span>
              <h2 className="cmn-cine-equipe__title">
                Cinema feito<br />por muitas mãos.
              </h2>

              <div className="cmn-cine-equipe__text-block">
                <p>
                  O Cine Coroadinho acontece a partir do trabalho coletivo de pessoas comprometidas com a cultura e com o território.
                </p>
                <p>
                  Da organização das sessões à mobilização da comunidade, cada etapa transforma o cinema em uma experiência construída em conjunto.
                </p>
                <p>
                  É essa rede de colaboração que permite que novas histórias continuem chegando ao Coroadinho.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Fotografia Ampla da Equipe */}
            <div className="cmn-cine-equipe__media-col">
              <div className="cmn-cine-equipe__image-frame">
                <img
                  src={cineEquipeImg}
                  alt="Equipe e lideranças articuladoras do Cine Coroadinho reunidas com camisetas temáticas"
                  className="cmn-cine-equipe__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. GALERIA UNIFORME (2 × 2, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-cine-galeria" aria-label="Galeria de imagens do Cine Coroadinho">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-galeria__wrapper">
            <div className="cmn-cine-galeria__header">
              <span className="cmn-cine-badge">REGISTROS</span>
              <h2 className="cmn-cine-galeria__title">
                O Cine Coroadinho em imagens.
              </h2>
              <p className="cmn-cine-galeria__subtitle">
                Encontros, sessões e pessoas que fazem do cinema uma experiência coletiva no território.
              </p>
            </div>

            {/* Grade Uniforme de 2 × 2 Colunas */}
            <div className="cmn-cine-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-cine-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-cine-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-cine-galeria__img"
                      loading="lazy"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-cine-galeria__caption-box">
                    <span className="cmn-cine-galeria__tag">{item.tag}</span>
                    <p className="cmn-cine-galeria__caption-text">{item.caption}</p>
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
          className="cmn-cine-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-cine-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-cine-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-cine-lightbox__image"
            />
            <div className="cmn-cine-lightbox__info">
              <span className="cmn-cine-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-cine-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          8. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-cine-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-cine-cta__content">
            <span className="cmn-cine-badge">HISTÓRIAS QUE CONTINUAM</span>
            <h2 className="cmn-cine-cta__quote">
              Quando o cinema chega ao território,<br />
              <span className="cmn-cine-cta__highlight">novas histórias ganham espaço.</span>
            </h2>
            <p className="cmn-cine-cta__text">
              Cultura, encontro e comunicação fortalecendo o direito de viver e produzir novas narrativas a partir do território.
            </p>

            <Link
              to="/#projetos"
              className="cmn-cine-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-cine-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
