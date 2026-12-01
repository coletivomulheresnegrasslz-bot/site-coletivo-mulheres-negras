import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets otimizados do Projeto Capoeira
import capoeiraJogoImg from '../assets/projetos/Capoeira/web/capoeira-jogo.webp'
import capoeiraRodaImg from '../assets/projetos/Capoeira/web/capoeira-roda.webp'
import capoeiraBateriaImg from '../assets/projetos/Capoeira/web/capoeira-bateria.webp'
import capoeiraGrupoImg from '../assets/projetos/Capoeira/web/capoeira-grupo.webp'

import './Capoeira.css'

/**
 * Itens da Galeria Uniforme da Capoeira (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'capoeira-gal-1',
    src: capoeiraJogoImg,
    alt: 'Jovens jogando capoeira diante da bateria de berimbaus e atabaque na Casa das Pretas',
    tag: 'O JOGO',
    caption: 'Diálogo corporal, ginga e presença no encontro entre capoeiristas.',
    objectPosition: 'center 25%',
  },
  {
    id: 'capoeira-gal-2',
    src: capoeiraRodaImg,
    alt: 'Mulheres em movimento no centro da roda de capoeira cercadas por crianças, jovens e bateria no Quintal Cultural',
    tag: 'PROTAGONISMO',
    caption: 'Mulheres e jovens ocupando o centro da roda com força, ritmo e liberdade.',
    objectPosition: 'center 38%',
  },
  {
    id: 'capoeira-gal-3',
    src: capoeiraBateriaImg,
    alt: 'Bateria de berimbaus, pandeiros e atabaque conduzindo roda noturna no Quintal Cultural da Casa das Pretas',
    tag: 'BATERIA & CANTO',
    caption: 'Berimbaus, atabaque e palmas conduzindo a energia ancestral da roda.',
    objectPosition: 'center 42%',
  },
  {
    id: 'capoeira-gal-4',
    src: capoeiraGrupoImg,
    alt: 'Crianças, jovens, mulheres e mestres da capoeira reunidos com berimbau, atabaque e pandeiro no Quintal',
    tag: 'COLETIVIDADE',
    caption: 'Crianças, jovens e lideranças celebrando o aprendizado compartilhado no território.',
    objectPosition: 'center 40%',
  },
]

export default function Capoeira() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    document.title = 'Capoeira • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-capoeira">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-capoeira-hero" aria-label="Apresentação do Projeto Capoeira">
        <div className="cmn-capoeira-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-capoeira-hero__content">
              {/* Eyebrow */}
              <div className="cmn-capoeira-hero__eyebrow">
                <span>CULTURA & ANCESTRALIDADE</span>
                <svg
                  className="cmn-capoeira-hero__wave"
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
              <h1 className="cmn-capoeira-hero__title">
                Capoeira
              </h1>

              {/* Texto de Apoio */}
              <p className="cmn-capoeira-hero__desc">
                Corpo, ritmo, memória e resistência afro-brasileira em roda: uma vivência que fortalece crianças, juventudes e mulheres no Coroadinho.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-capoeira-hero__meta">
                <span className="cmn-capoeira-hero__meta-pill">COROADINHO</span>
                <span className="cmn-capoeira-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#historia" className="cmn-capoeira-hero__anchor" aria-label="Rolar para sobre a história da Capoeira">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-capoeira-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-capoeira-hero__media">
              <div className="cmn-capoeira-hero__image-frame">
                <img
                  src={capoeiraJogoImg}
                  alt="Jovens jogando capoeira ao som de berimbaus e atabaque na Casa das Pretas"
                  className="cmn-capoeira-hero__image"
                  style={{ objectPosition: 'center 25%' }}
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
      <section id="historia" className="cmn-capoeira-historia" aria-label="História da Capoeira no Coletivo">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-historia__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-capoeira-historia__left">
              <span className="cmn-capoeira-badge">NOSSA HISTÓRIA</span>
              <h2 className="cmn-capoeira-historia__title">
                Ginga, resistência e<br />
                ancestralidade em roda.
              </h2>
              <div className="cmn-capoeira-historia__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-capoeira-historia__right">
              <p className="cmn-capoeira-historia__paragraph">
                A Capoeira na Casa das Pretas nasce como um espaço de encontro, formação e preservação de uma das mais potentes manifestações da cultura afro-brasileira, unindo luta, dança, musicalidade e filosofia popular no coração do Coroadinho.
              </p>

              <p className="cmn-capoeira-historia__paragraph">
                Nas rodas e aulas realizadas no Quintal Cultural, crianças, adolescentes, jovens e mulheres desenvolvem consciência corporal, disciplina, escuta e autoestima, aproximando-se de uma herança histórica construída pela resistência negra.
              </p>

              <p className="cmn-capoeira-historia__paragraph">
                Mais do que movimentos físicos, a prática convida cada participante a aprender em comunidade, respeitando o ritmo do outro, valorizando mestres e educadores e reconhecendo o próprio corpo como território de liberdade.
              </p>

              <p className="cmn-capoeira-historia__paragraph cmn-capoeira-historia__paragraph--highlight">
                “Na roda de capoeira, cada ginga carrega memória ancestral e abre caminhos de pertencimento e autonomia.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. A RODA & O MOVIMENTO (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-capoeira-roda" aria-label="A roda e o movimento da capoeira">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-roda__grid">
            {/* Coluna Esquerda: Fotografia da Roda */}
            <div className="cmn-capoeira-roda__media-col">
              <div className="cmn-capoeira-roda__image-frame">
                <img
                  src={capoeiraRodaImg}
                  alt="Duas mulheres jogando no centro da roda de capoeira cercadas pela comunidade no Quintal Cultural"
                  className="cmn-capoeira-roda__image"
                  style={{ objectPosition: 'center 38%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-capoeira-roda__content-col">
              <span className="cmn-capoeira-badge">CORPO & PROTAGONISMO</span>
              <h2 className="cmn-capoeira-roda__title">
                A roda como espaço<br />de força e liberdade.
              </h2>

              <div className="cmn-capoeira-roda__text-block">
                <p>
                  No centro da roda, meninas, mulheres e jovens ocupam o espaço com presença, criatividade e confiança. O jogo acontece como diálogo atento, no qual cada movimento responde ao outro em equilíbrio entre força e leveza.
                </p>
                <p>
                  A vivência fortalece a autonomia corporal, estimula o protagonismo feminino e cria um ambiente acolhedor onde todas as idades aprendem juntas, sustentadas pelo olhar e pelas palmas da comunidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FAIXA EDITORIAL (Compacta & Discreta)
          ============================================================ */}
      <section className="cmn-capoeira-faixa" aria-label="Pilares da Capoeira">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-faixa__track">
            <span className="cmn-capoeira-faixa__word">GINGA</span>
            <span className="cmn-capoeira-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-capoeira-faixa__word">ANCESTRALIDADE</span>
            <span className="cmn-capoeira-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-capoeira-faixa__word">RITMO</span>
            <span className="cmn-capoeira-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-capoeira-faixa__word">RESISTÊNCIA</span>
            <span className="cmn-capoeira-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-capoeira-faixa__word">PERTENCIMENTO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. MUSICALIDADE & BATERIA (Texto à Esquerda / Imagem à Direita)
          ============================================================ */}
      <section className="cmn-capoeira-bateria" aria-label="Musicalidade e bateria da capoeira">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-bateria__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-capoeira-bateria__content-col">
              <span className="cmn-capoeira-badge">MUSICALIDADE & MEMÓRIA</span>
              <h2 className="cmn-capoeira-bateria__title">
                O som do berimbau<br />que guia o encontro.
              </h2>

              <div className="cmn-capoeira-bateria__text-block">
                <p>
                  Na capoeira, a música é fundamento. Berimbaus, atabaque, pandeiros e cantigas conduzem o tempo da roda, transmitem histórias ancestrais e despertam a escuta coletiva.
                </p>
                <p>
                  Aprender a tocar, cantar e responder o coro aproxima crianças e jovens da oralidade afro-brasileira, reforçando que cada voz e cada instrumento têm papel essencial na harmonia do grupo.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Imagem da Bateria */}
            <div className="cmn-capoeira-bateria__media-col">
              <div className="cmn-capoeira-bateria__image-frame">
                <img
                  src={capoeiraBateriaImg}
                  alt="Mulheres e educadores tocando berimbaus, pandeiros e atabaque em roda noturna no Quintal Cultural"
                  className="cmn-capoeira-bateria__image"
                  style={{ objectPosition: 'center 42%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. COLETIVIDADE & FORMAÇÃO (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-capoeira-coletividade" aria-label="Coletividade e formação na capoeira">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-coletividade__grid">
            {/* Coluna Esquerda: Fotografia do Grupo */}
            <div className="cmn-capoeira-coletividade__media-col">
              <div className="cmn-capoeira-coletividade__image-frame">
                <img
                  src={capoeiraGrupoImg}
                  alt="Grupo de capoeira reunido com crianças, jovens, mulheres e mestres segurando instrumentos no Quintal"
                  className="cmn-capoeira-coletividade__image"
                  style={{ objectPosition: 'center 40%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-capoeira-coletividade__content-col">
              <span className="cmn-capoeira-badge">COLETIVIDADE & FORMAÇÃO</span>
              <h2 className="cmn-capoeira-coletividade__title">
                Aprender em roda,<br />crescer em comunidade.
              </h2>

              <div className="cmn-capoeira-coletividade__text-block">
                <p>
                  A roda de capoeira reúne gerações e constrói laços duradouros no Coroadinho. Entre treinos, apresentações e trocas com mestres e educadores, crianças e juventudes encontram um espaço seguro de referência e afeto.
                </p>
                <p>
                  Assim, a capoeira segue viva no território como escola de cidadania, respeito mútuo e orgulho da cultura negra maranhense e brasileira.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. GALERIA UNIFORME (2 × 2, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-capoeira-galeria" aria-label="Galeria de imagens da Capoeira">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-galeria__wrapper">
            <div className="cmn-capoeira-galeria__header">
              <span className="cmn-capoeira-badge">REGISTROS</span>
              <h2 className="cmn-capoeira-galeria__title">
                A Capoeira em movimento.
              </h2>
              <p className="cmn-capoeira-galeria__subtitle">
                Encontros, rodas, musicalidade e a força coletiva das crianças, jovens e mulheres na Casa das Pretas.
              </p>
            </div>

            {/* Grade Uniforme de 2 × 2 Colunas */}
            <div className="cmn-capoeira-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-capoeira-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-capoeira-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-capoeira-galeria__img"
                      style={{ objectPosition: item.objectPosition || 'center' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-capoeira-galeria__caption-box">
                    <span className="cmn-capoeira-galeria__tag">{item.tag}</span>
                    <p className="cmn-capoeira-galeria__caption-text">{item.caption}</p>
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
          className="cmn-capoeira-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-capoeira-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-capoeira-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-capoeira-lightbox__image"
            />
            <div className="cmn-capoeira-lightbox__info">
              <span className="cmn-capoeira-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-capoeira-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          8. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-capoeira-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-capoeira-cta__content">
            <span className="cmn-capoeira-badge">ANCESTRALIDADE EM MOVIMENTO</span>
            <h2 className="cmn-capoeira-cta__quote">
              A roda continua girando<br />
              <span className="cmn-capoeira-cta__highlight">com força, ritmo e pertencimento.</span>
            </h2>
            <p className="cmn-capoeira-cta__text">
              Corpo, música e memória ancestral fortalecendo crianças, juventudes e mulheres no Coroadinho.
            </p>

            <Link
              to="/#projetos"
              className="cmn-capoeira-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-capoeira-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
