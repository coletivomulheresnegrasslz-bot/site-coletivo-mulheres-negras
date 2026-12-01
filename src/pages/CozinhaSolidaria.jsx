import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Cozinha Solidária
import cozinhaHeroImg from '../assets/projetos/cozinha-solidaria/cozinha1.jpg'
import cozinhaPartilhaImg from '../assets/projetos/cozinha-solidaria/cozinha2.jpg'
import cozinhaTiasImg from '../assets/projetos/cozinha-solidaria/as-tias.jpg'
import cozinhaFormacaoImg from '../assets/projetos/cozinha-solidaria/IMG_5306.PNG'
import videoCozinha from '../assets/projetos/cozinha-solidaria/video-cozinha-final-subpag.mp4'

import './CozinhaSolidaria.css'

/**
 * Itens da Galeria Uniforme da Cozinha Solidária (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'cozinha-gal-1',
    src: cozinhaHeroImg,
    alt: 'Mulheres cozinhando juntas em grandes panelas na Cozinha Solidária',
    tag: 'PREPARO COLETIVO',
    caption: 'Saberes, afeto e cuidado compartilhados no dia a dia da cozinha.',
  },
  {
    id: 'cozinha-gal-2',
    src: cozinhaPartilhaImg,
    alt: 'Distribuição e partilha comunitária de alimentos no território do Coroadinho',
    tag: 'PARTILHA',
    caption: 'Alimentação digna como direito fundamental e fortalecimento comunitário.',
  },
  {
    id: 'cozinha-gal-3',
    src: cozinhaTiasImg,
    alt: 'Cozinheiras tradicionais preparando refeições comunitárias com vapor subindo da panela',
    tag: 'ENCONTRO & MEMÓRIA',
    caption: 'A cozinha como espaço de vínculo, acolhimento e ancestralidade.',
  },
  {
    id: 'cozinha-gal-4',
    src: cozinhaFormacaoImg,
    alt: 'Mulheres participando de formação e capacitação culinária no projeto',
    tag: 'AUTONOMIA',
    caption: 'Práticas e oficinas que fortalecem mulheres, famílias e a comunidade.',
  },
]

export default function CozinhaSolidaria() {
  const [activeImage, setActiveImage] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    document.title = 'Cozinha Solidária • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-cozinha-solidaria">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-cozinha-hero" aria-label="Apresentação da Cozinha Solidária">
        <div className="cmn-cozinha-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-cozinha-hero__content">
              {/* Eyebrow */}
              <div className="cmn-cozinha-hero__eyebrow">
                <span>SOBERANIA ALIMENTAR & CUIDADO</span>
                <svg
                  className="cmn-cozinha-hero__wave"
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
              <h1 className="cmn-cozinha-hero__title">
                Cozinha Solidária
              </h1>

              {/* Subtítulo / Lead */}
              <p className="cmn-cozinha-hero__lead">
                Comida que acolhe,<br />fortalece e transforma.
              </p>

              {/* Texto Descritivo Curto */}
              <p className="cmn-cozinha-hero__desc">
                Uma iniciativa de enfrentamento à insegurança alimentar construída a partir do cuidado coletivo, da autonomia e do fortalecimento do território.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-cozinha-hero__meta">
                <span className="cmn-cozinha-hero__meta-pill">COROADINHO</span>
                <span className="cmn-cozinha-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#sobre" className="cmn-cozinha-hero__anchor" aria-label="Rolar para sobre o projeto Cozinha Solidária">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-cozinha-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-cozinha-hero__media">
              <div className="cmn-cozinha-hero__image-frame">
                <img
                  src={cozinhaHeroImg}
                  alt="Mulheres da Cozinha Solidária preparando alimentos juntas em grandes panelas"
                  className="cmn-cozinha-hero__image"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. SOBRE O PROJETO (Logo após o Hero)
          ============================================================ */}
      <section id="sobre" className="cmn-cozinha-sobre" aria-label="Sobre a Cozinha Solidária">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-sobre__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-cozinha-sobre__left">
              <span className="cmn-cozinha-badge">SOBRE O PROJETO</span>
              <h2 className="cmn-cozinha-sobre__title">
                Alimento também<br />
                é direito e dignidade.
              </h2>
              <div className="cmn-cozinha-sobre__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-cozinha-sobre__right">
              <p className="cmn-cozinha-sobre__paragraph">
                A Cozinha Solidária nasce do compromisso com o enfrentamento à insegurança alimentar e com o fortalecimento das redes de cuidado no território do Coroadinho.
              </p>

              <p className="cmn-cozinha-sobre__paragraph">
                Mais do que produzir e distribuir alimentos, a iniciativa compreende a alimentação como direito, dignidade e elemento fundamental para o fortalecimento das famílias e da comunidade.
              </p>

              <p className="cmn-cozinha-sobre__paragraph cmn-cozinha-sobre__paragraph--highlight">
                A partir do trabalho coletivo, a cozinha articula cuidado, saberes, autonomia e solidariedade, aproximando mulheres, famílias e diferentes gerações em torno da construção de respostas comunitárias para desafios presentes no território.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. COMIDA, CUIDADO E TERRITÓRIO
          ============================================================ */}
      <section className="cmn-cozinha-cuidado" aria-label="Comida, cuidado e território">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-cuidado__grid">
            {/* Coluna Esquerda: Fotografia de Preparo Coletivo */}
            <div className="cmn-cozinha-cuidado__media-col">
              <div className="cmn-cozinha-cuidado__image-frame">
                <img
                  src={cozinhaTiasImg}
                  alt="Preparo coletivo com vapor subindo da panela em espaço comunitário da Casa das Pretas"
                  className="cmn-cozinha-cuidado__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-cozinha-cuidado__content-col">
              <span className="cmn-cozinha-badge">CUIDADO QUE SE COMPARTILHA</span>
              <h2 className="cmn-cozinha-cuidado__title">
                Cozinhar também<br />é construir comunidade.
              </h2>

              <div className="cmn-cozinha-cuidado__text-block">
                <p>
                  O preparo dos alimentos acontece como prática coletiva. Cada etapa - organização, cozinha, partilha e distribuição - fortalece vínculos e mobiliza saberes presentes na própria comunidade.
                </p>
                <p>
                  A cozinha se transforma, assim, em espaço de encontro, colaboração e construção de autonomia, valorizando experiências e conhecimentos que atravessam gerações.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. COMO ACONTECE / NO TERRITÓRIO
          ============================================================ */}
      <section className="cmn-cozinha-territorio" aria-label="Como acontece a Cozinha Solidária no território">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-territorio__grid">
            {/* Coluna Esquerda: Imagem da Partilha Comunitária */}
            <div className="cmn-cozinha-territorio__media-col">
              <div className="cmn-cozinha-territorio__image-frame">
                <img
                  src={cozinhaPartilhaImg}
                  alt="Distribuição e partilha de refeições com crianças e moradoras do Coroadinho"
                  className="cmn-cozinha-territorio__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo e Faixa Horizontal Compacta */}
            <div className="cmn-cozinha-territorio__content-col">
              <span className="cmn-cozinha-badge">NO TERRITÓRIO</span>
              <h2 className="cmn-cozinha-territorio__title">
                Da cozinha para<br />a comunidade.
              </h2>

              {/* Faixa Horizontal Compacta dos 3 Momentos */}
              <div className="cmn-cozinha-territorio__stages-strip">
                <div className="cmn-cozinha-territorio__stage-col">
                  <span>PREPARO</span>
                </div>
                <div className="cmn-cozinha-territorio__stage-divider" aria-hidden="true">•</div>
                <div className="cmn-cozinha-territorio__stage-col">
                  <span>PARTILHA</span>
                </div>
                <div className="cmn-cozinha-territorio__stage-divider" aria-hidden="true">•</div>
                <div className="cmn-cozinha-territorio__stage-col">
                  <span>FORTALECIMENTO</span>
                </div>
              </div>

              <div className="cmn-cozinha-territorio__text-block">
                <p>
                  As ações da Cozinha Solidária organizam-se de forma contínua no território, integrando desde o planejamento e o recebimento de ingredientes até a partilha direta das refeições preparadas pelas mulheres da comunidade.
                </p>
                <p>
                  Cada refeição servida reafirma o cuidado mútuo, aproxima vizinhas e vizinhos e transforma o ato de alimentar em um gesto concreto de acolhimento, afeto e emancipação social.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. SOBERANIA ALIMENTAR
          ============================================================ */}
      <section className="cmn-cozinha-soberania" aria-label="Soberania alimentar e direito à alimentação">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-soberania__grid">
            {/* Coluna Esquerda: Texto Institucional */}
            <div className="cmn-cozinha-soberania__content-col">
              <span className="cmn-cozinha-badge">SOBERANIA ALIMENTAR</span>
              <h2 className="cmn-cozinha-soberania__title">
                Comer bem também<br />é um direito.
              </h2>

              <div className="cmn-cozinha-soberania__text-block">
                <p>
                  A soberania alimentar orienta a atuação da Cozinha Solidária como uma prática que vai além do acesso emergencial à alimentação. Ela envolve autonomia, participação comunitária e valorização dos saberes locais.
                </p>
                <p>
                  Ao fortalecer redes de cuidado e promover ações construídas junto ao território, o projeto contribui para que a alimentação de qualidade seja compreendida como parte indispensável dos direitos humanos, da dignidade e da qualidade de vida.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Imagem de Formação e Saberes */}
            <div className="cmn-cozinha-soberania__media-col">
              <div className="cmn-cozinha-soberania__image-frame">
                <img
                  src={cozinhaFormacaoImg}
                  alt="Mulheres da comunidade em oficina e capacitação culinária no projeto"
                  className="cmn-cozinha-soberania__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAIXA EDITORIAL DISCRETA
          ============================================================ */}
      <section className="cmn-cozinha-faixa" aria-label="Pilares da Cozinha Solidária">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-faixa__track">
            <span className="cmn-cozinha-faixa__word">ALIMENTO</span>
            <span className="cmn-cozinha-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cozinha-faixa__word">DIGNIDADE</span>
            <span className="cmn-cozinha-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cozinha-faixa__word">AUTONOMIA</span>
            <span className="cmn-cozinha-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cozinha-faixa__word">CUIDADO</span>
            <span className="cmn-cozinha-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-cozinha-faixa__word">TERRITÓRIO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. GALERIA UNIFORME (2 × 2, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-cozinha-galeria" aria-label="Galeria de vivências da Cozinha Solidária">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-galeria__wrapper">
            <div className="cmn-cozinha-galeria__header">
              <span className="cmn-cozinha-badge">MEMÓRIAS & VIVÊNCIAS</span>
              <h2 className="cmn-cozinha-galeria__title">
                Saberes, panelas e cuidado compartilhado.
              </h2>
              <p className="cmn-cozinha-galeria__subtitle">
                Registros dos momentos de preparo, partilha, formação e convivência comunitária na Casa das Pretas.
              </p>
            </div>

            {/* Grade Uniforme de 2 × 2 Colunas */}
            <div className="cmn-cozinha-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-cozinha-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-cozinha-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-cozinha-galeria__img"
                      loading="lazy"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-cozinha-galeria__caption-box">
                    <span className="cmn-cozinha-galeria__tag">{item.tag}</span>
                    <p className="cmn-cozinha-galeria__caption-text">{item.caption}</p>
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
          className="cmn-cozinha-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-cozinha-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-cozinha-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-cozinha-lightbox__image"
            />
            <div className="cmn-cozinha-lightbox__info">
              <span className="cmn-cozinha-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-cozinha-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          VÍDEO DA COZINHA SOLIDÁRIA
          ============================================================ */}
      <section className="cmn-cozinha-video" aria-label="Vídeo da Cozinha Solidária">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-video__header">
            <span className="cmn-cozinha-badge">EM MOVIMENTO</span>
            <h2 className="cmn-cozinha-video__title">
              O cuidado que alimenta<br />e transforma o território.
            </h2>
          </div>

          <div className="cmn-cozinha-video__frame">
            <video
              ref={videoRef}
              src={videoCozinha}
              poster={cozinhaHeroImg}
              controls
              playsInline
              preload="metadata"
              className="cmn-cozinha-video__player"
              aria-label="Vídeo das atividades e partilha da Cozinha Solidária no Coroadinho"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          7. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-cozinha-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-cozinha-cta__content">
            <span className="cmn-cozinha-badge">CUIDADO QUE CONTINUA</span>
            <h2 className="cmn-cozinha-cta__quote">
              Quando o alimento é partilhado,<br />
              <span className="cmn-cozinha-cta__highlight">o território se fortalece.</span>
            </h2>
            <p className="cmn-cozinha-cta__text">
              A Cozinha Solidária transforma o cuidado em ação coletiva e fortalece caminhos de autonomia e dignidade.
            </p>

            <Link
              to="/#projetos"
              className="cmn-cozinha-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-cozinha-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
