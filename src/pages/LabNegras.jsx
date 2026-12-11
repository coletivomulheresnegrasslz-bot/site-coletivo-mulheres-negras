import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight, Download, BookOpen } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Lab Negras
import heroImg from '../assets/projetos/lab-negras/lab3.jpg'
import logoLabNegras from '../assets/projetos/lab-negras/logo-labnegras.png'
import facilitacaoImg from '../assets/projetos/lab-negras/IMG_5379.jpg'
import celebracaoImg from '../assets/projetos/lab-negras/lab2.jpg'
import formacaoImg from '../assets/projetos/lab-negras/lab1.jpg'
import equipeImg from '../assets/projetos/lab-negras/labnegras-card.jpg'
import territorioImg from '../assets/projetos/lab-negras/lab4.jpg'
import construcaoColetiva1 from '../assets/projetos/lab-negras/Construções coletivas1.jpeg'
import construcaoColetiva2 from '../assets/projetos/lab-negras/Construções coletivas2.JPG'
import construcaoColetiva3 from '../assets/projetos/lab-negras/Construções coletivas3.jpeg'
import construcaoColetiva4 from '../assets/projetos/lab-negras/Construções coletivas4.jpeg'
import cartilhaLabPdf from '../assets/projetos/lab-negras/Cartilha-LABNEGRAS.pdf'

import './LabNegras.css'

/**
 * Itens da Galeria Uniforme do Lab Negras (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'lab-gal-1',
    src: celebracaoImg,
    alt: 'Mulheres reunidas em círculo dançando e celebrando a formação no Lab Negras',
    tag: 'CELEBRAÇÃO',
    caption: 'Mulheres reunidas em processos de formação, afeto e fortalecimento mútuo.',
  },
  {
    id: 'lab-gal-2',
    src: formacaoImg,
    alt: 'Círculo de formação com participantes atentas à educadora do Lab Negras',
    tag: 'FORMAÇÃO',
    caption: 'Troca de saberes, debates críticos e construção coletiva de conhecimento.',
  },
  {
    id: 'lab-gal-3',
    src: equipeImg,
    alt: 'Equipe de educadoras e lideranças do Lab Negras reunidas em uniforme verde institucional',
    tag: 'COLETIVIDADE',
    caption: 'Educadoras e lideranças articulando ações e vivências no território.',
  },
  {
    id: 'lab-gal-4',
    src: territorioImg,
    alt: 'Estandarte do Coletivo Mulheres Negras da Periferia em espaço comunitário tradicional',
    tag: 'TERRITÓRIO',
    caption: 'Espaços comunitários de escuta, acolhimento e valorização ancestral.',
  },
]

const CONSTRUCOES_FEATURED_IMAGE = {
  id: 'lab-construcoes-cartilha',
  src: construcaoColetiva2,
  alt: 'Participante sorrindo e segurando exemplar impresso da cartilha Mulheres Periféricas: território, raça, gênero e adaptação climática do Lab Negras',
  tag: 'CARTILHA LAB NEGRAS',
  caption: 'Publicação coletiva "Mulheres Periféricas: território, raça, gênero e adaptação climática".',
}

const CONSTRUCOES_GALLERY_ITEMS = [
  {
    id: 'lab-construcoes-1',
    src: construcaoColetiva1,
    alt: 'Mulheres integrantes do Lab Negras vestindo saias floridas tradicionais e camisas do projeto diante de ruínas históricas com altar ancestral',
    tag: 'TERRITÓRIO & ANCESTRALIDADE',
    caption: 'Soluções coletivas, ancestrais e comunitárias construídas por mulheres negras no território.',
  },
  {
    id: 'lab-construcoes-3',
    src: construcaoColetiva3,
    alt: 'Mãos de integrante do Lab Negras segurando imagens sagradas de São Benedito e Pretos Velhos',
    tag: 'SABERES DE TERREIRO',
    caption: 'A relação com os terreiros, a espiritualidade e a memória ancestral como força comunitária.',
  },
  {
    id: 'lab-construcoes-4',
    src: construcaoColetiva4,
    alt: 'Integrantes do Lab Negras celebrando a cultura popular e ancestral com saias tradicionais ao ar livre',
    tag: 'CULTURA LOCAL',
    caption: 'Protagonismo feminino negro e cultura local vivos na formulação de respostas coletivas.',
  },
]

export default function LabNegras() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    document.title = 'Lab Negras • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-lab-negras">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-lab-hero" aria-label="Apresentação do Projeto Lab Negras">
        <div className="cmn-lab-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-lab-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-lab-hero__content">
              {/* Eyebrow */}
              <div className="cmn-lab-hero__eyebrow">
                <span>FORMAÇÃO & JUSTIÇA SOCIAL</span>
                <svg
                  className="cmn-lab-hero__wave"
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
              <h1 className="cmn-lab-hero__title">
                Lab Negras
              </h1>

              {/* Subtítulo / Lead */}
              <p className="cmn-lab-hero__lead">
                Conhecimento, autonomia e transformação coletiva.
              </p>

              {/* Texto Descritivo */}
              <p className="cmn-lab-hero__desc">
                Um espaço de formação, pesquisa e troca de conhecimentos sobre gênero, raça, território, autonomia e justiça social.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-lab-hero__meta">
                <span className="cmn-lab-hero__meta-pill">COROADINHO</span>
                <span className="cmn-lab-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#sobre" className="cmn-lab-hero__anchor" aria-label="Rolar para sobre o Lab Negras">
                <span>CONHEÇA O LAB</span>
                <ArrowDown size={15} className="cmn-lab-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-lab-hero__media">
              <div className="cmn-lab-hero__image-frame">
                <img
                  src={heroImg}
                  alt="Grupo de participantes e lideranças do Lab Negras segurando a bandeira do projeto no Coroadinho"
                  className="cmn-lab-hero__image"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. SOBRE O LAB NEGRAS (Logo após o Hero)
          ============================================================ */}
      <section id="sobre" className="cmn-lab-sobre" aria-label="Sobre o Lab Negras">
        <div className="cmn-institutional-container">
          <div className="cmn-lab-sobre__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-lab-sobre__left">
              <span className="cmn-lab-badge">SOBRE O PROJETO</span>
              <h2 className="cmn-lab-sobre__title">
                Conhecimento que<br />
                fortalece trajetórias.
              </h2>
              <div className="cmn-lab-sobre__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-lab-sobre__right">
              <p className="cmn-lab-sobre__paragraph">
                O Lab Negras é um espaço de formação, pesquisa, <strong>produção</strong> e troca de conhecimentos que coloca as experiências e saberes de <strong>mulheres negras</strong>, <strong>periféricas</strong> e <strong>quilombolas</strong> no centro dos processos de aprendizagem e construção coletiva.
              </p>

              <p className="cmn-lab-sobre__paragraph">
                Seus traços e símbolos expressam a conexão profunda entre as raízes culturais, o território periférico e <strong>quilombola</strong>, e a produção autônoma de conhecimento.
              </p>

              <p className="cmn-lab-sobre__paragraph cmn-lab-sobre__paragraph--highlight">
                Aprofunda o debate sobre gênero, raça, território e justiça climática, fortalecendo a organização coletiva e a participação de mulheres negras em espaços de decisão, por meio de oficinas, encontros e ações ligadas à produtividade, memória e bem-viver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. IDENTIDADE / LOGO DO PROJETO
          ============================================================ */}
      <section className="cmn-lab-identidade" aria-label="Identidade visual do Lab Negras">
        <div className="cmn-institutional-container">
          <div className="cmn-lab-identidade__grid">
            {/* Coluna Esquerda: Conceito e Narrativa */}
            <div className="cmn-lab-identidade__content">
              <span className="cmn-lab-badge">IDENTIDADE VISUAL</span>
              <h2 className="cmn-lab-identidade__title">
                A força da nossa<br />identidade.
              </h2>
              <p className="cmn-lab-identidade__text">
                A marca do Lab Negras sintetiza a ancestralidade, a força e a criatividade das mulheres negras maranhenses. Seus traços e símbolos expressam a conexão profunda entre as raízes culturais, o território periférico e a produção autônoma de conhecimento.
              </p>
              <div className="cmn-lab-identidade__quote-card">
                <p className="cmn-lab-identidade__quote-text">
                  “Formação, pesquisa e construção coletiva de conhecimento com a essência e a força do Maranhão.”
                </p>
              </div>
            </div>

            {/* Coluna Direita: Apresentação Nobre do Logo */}
            <div className="cmn-lab-identidade__media">
              <div className="cmn-lab-identidade__logo-frame">
                <img
                  src={logoLabNegras}
                  alt="Identidade visual oficial do Lab Negras com ilustração ancestral de mulher negra e grafismos maranhenses"
                  className="cmn-lab-identidade__logo"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FORMAÇÃO EM MOVIMENTO / COMO ACONTECE
          ============================================================ */}
      <section className="cmn-lab-formacao" aria-label="Formação em movimento no Lab Negras">
        <div className="cmn-institutional-container">
          <div className="cmn-lab-formacao__grid">
            {/* Coluna Esquerda: Imagem da Vivência Formativa */}
            <div className="cmn-lab-formacao__media-col">
              <div className="cmn-lab-formacao__image-frame">
                <img
                  src={facilitacaoImg}
                  alt="Educadoras do Lab Negras facilitando oficina formativa no território"
                  className="cmn-lab-formacao__image"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-lab-formacao__content-col">
              <span className="cmn-lab-badge">FORMAÇÃO EM MOVIMENTO</span>
              <h2 className="cmn-lab-formacao__title">
                Aprender, trocar e<br />construir juntas.
              </h2>

              <div className="cmn-lab-formacao__text-block">
                <p>
                  As atividades do Lab Negras são construídas a partir do encontro, da escuta atenta e da partilha de vivências. As oficinas e rodas de debate aproximam diferentes saberes e criam espaços acolhedores para reflexão, desenvolvimento pessoal e fortalecimento mútuo.
                </p>
                <p>
                  Cada encontro busca conectar conhecimento, território e prática cotidiana, valorizando as experiências de mulheres negras como produtoras legítimas de saber e agentes ativas de transformação no Coroadinho.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. CONSTRUÇÕES COLETIVAS / PRODUÇÕES E CARTILHA
          ============================================================ */}
      <section className="cmn-lab-construcoes" aria-label="Construções coletivas e Cartilha do Lab Negras">
        <div className="cmn-institutional-container">
          {/* Cabeçalho Editorial da Seção */}
          <div className="cmn-lab-construcoes__header">
            <span className="cmn-lab-badge">CONSTRUÇÕES COLETIVAS</span>
            <h2 className="cmn-lab-construcoes__title">
              Produções que nascem do território.
            </h2>
            <p className="cmn-lab-construcoes__intro">
              Para além das oficinas e rodas de formação, o Lab Negras materializa o saber produzido em conjunto por meio de publicações, registros e materiais educativos construídos coletivamente.
            </p>
          </div>

          {/* Card Único Unificado: Texto + Botão à Esquerda e Foto da Cartilha Integrada à Direita */}
          <article className="cmn-lab-cartilha-showcase" aria-label="Cartilha Lab Negras para download">
            <div className="cmn-lab-cartilha-showcase__body">
              <div className="cmn-lab-cartilha-card__header">
                <span className="cmn-lab-cartilha-card__icon" aria-hidden="true">
                  <BookOpen size={18} />
                </span>
                <span className="cmn-lab-cartilha-card__eyebrow">
                  PUBLICAÇÃO • CARTILHA LAB NEGRAS
                </span>
              </div>

              <h3 className="cmn-lab-cartilha-card__title">
                Mulheres Periféricas: território, raça, gênero e adaptação climática
              </h3>

              <p className="cmn-lab-cartilha-card__text">
                A cartilha destaca como mulheres negras constroem soluções coletivas, ancestrais e comunitárias (incluindo a relação com os terreiros e a cultura local) para enfrentar desigualdades socioambientais, valorizando o protagonismo feminino negro e as vivências periféricas na formulação de respostas e políticas públicas.
              </p>

              <div className="cmn-lab-cartilha-card__actions">
                <a
                  href={cartilhaLabPdf}
                  download="Cartilha-LABNEGRAS.pdf"
                  className="cmn-lab-cartilha-card__btn"
                  aria-label="Baixar a Cartilha Lab Negras em formato PDF"
                >
                  <Download size={17} className="cmn-lab-cartilha-card__btn-icon" aria-hidden="true" />
                  <span>BAIXAR CARTILHA (PDF)</span>
                </a>
                <span className="cmn-lab-cartilha-card__meta">Arquivo PDF • 12,6 MB</span>
              </div>
            </div>

            <div
              className="cmn-lab-cartilha-showcase__media"
              onClick={() => setActiveImage(CONSTRUCOES_FEATURED_IMAGE)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveImage(CONSTRUCOES_FEATURED_IMAGE)
                }
              }}
              aria-label={`Ampliar imagem: ${CONSTRUCOES_FEATURED_IMAGE.tag}`}
            >
              <img
                src={CONSTRUCOES_FEATURED_IMAGE.src}
                alt={CONSTRUCOES_FEATURED_IMAGE.alt}
                className="cmn-lab-cartilha-showcase__img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          {/* Galeria Complementar: 3 Registros de Construções Coletivas */}
          <div className="cmn-lab-construcoes__gallery">
            {CONSTRUCOES_GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="cmn-lab-construcoes__gallery-item"
                onClick={() => setActiveImage(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveImage(item)
                  }
                }}
                aria-label={`Ampliar imagem: ${item.tag}`}
              >
                <div className="cmn-lab-construcoes__gallery-wrap">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="cmn-lab-construcoes__gallery-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="cmn-lab-construcoes__caption-box">
                  <span className="cmn-lab-construcoes__tag">{item.tag}</span>
                  <p className="cmn-lab-construcoes__caption-text">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          6. FAIXA DE EIXOS TEMÁTICOS
          ============================================================ */}
      <section className="cmn-lab-faixa" aria-label="Eixos temáticos do Lab Negras">
        <div className="cmn-institutional-container">
          <div className="cmn-lab-faixa__track">
            <span className="cmn-lab-faixa__word">GÊNERO</span>
            <span className="cmn-lab-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-lab-faixa__word">RAÇA</span>
            <span className="cmn-lab-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-lab-faixa__word">TERRITÓRIO</span>
            <span className="cmn-lab-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-lab-faixa__word">AUTONOMIA</span>
            <span className="cmn-lab-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-lab-faixa__word">JUSTIÇA SOCIAL</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. GALERIA UNIFORME (2 × 2, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-lab-galeria" aria-label="Galeria de vivências do Lab Negras">
        <div className="cmn-institutional-container">
          <div className="cmn-lab-galeria__wrapper">
            <div className="cmn-lab-galeria__header">
              <span className="cmn-lab-badge">MEMÓRIAS & VIVÊNCIAS</span>
              <h2 className="cmn-lab-galeria__title">
                Encontros que geram autonomia e transformação.
              </h2>
              <p className="cmn-lab-galeria__subtitle">
                Registros dos momentos de formação, escuta, debate e celebração coletiva.
              </p>
            </div>

            {/* Grade Uniforme de 2 × 2 Colunas */}
            <div className="cmn-lab-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-lab-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-lab-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-lab-galeria__img"
                      loading="lazy"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-lab-galeria__caption-box">
                    <span className="cmn-lab-galeria__tag">{item.tag}</span>
                    <p className="cmn-lab-galeria__caption-text">{item.caption}</p>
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
          className="cmn-lab-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-lab-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-lab-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-lab-lightbox__image"
            />
            <div className="cmn-lab-lightbox__info">
              <span className="cmn-lab-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-lab-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          7. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-lab-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-lab-cta__content">
            <span className="cmn-lab-badge">CONHECIMENTO QUE CIRCULA</span>
            <h2 className="cmn-lab-cta__quote">
              Quando mulheres negras produzem conhecimento,<br />
              <span className="cmn-lab-cta__highlight">o território se fortalece.</span>
            </h2>
            <p className="cmn-lab-cta__text">
              Formação, autonomia e troca de saberes como caminhos para transformar realidades.
            </p>

            <Link
              to="/#projetos"
              className="cmn-lab-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-lab-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
