import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight, BookOpen, Bookmark, Heart } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Pretoteca Anastácia (Somente Fotografias)
import aprendizadoImg from '../assets/projetos/pretoteca/aprendizado.jpg'
import pretoteca2Img from '../assets/projetos/pretoteca/pretoteca2.jpg'
import leituraImg from '../assets/projetos/pretoteca/leitura.jpg'
import mediacaoLeituraImg from '../assets/projetos/pretoteca/mediação-leitura.png'
import culturaImg from '../assets/projetos/pretoteca/cultura.jpg'
import atividadesImg from '../assets/projetos/pretoteca/atividades.jpg'
import pretoteca1Img from '../assets/projetos/pretoteca/pretoteca1.jpg'

import './PretotecaAnastacia.css'

/**
 * Itens da Galeria Uniforme da Pretoteca Anastácia (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'pretoteca-gal-1',
    src: aprendizadoImg,
    alt: 'Educadora em vestido branco realizando contação de histórias com crianças sentadas no pátio',
    tag: 'VIVÊNCIA & CONTAÇÃO',
    caption: 'Encontros mediados pelos livros e pelas histórias.',
  },
  {
    id: 'pretoteca-gal-2',
    src: pretoteca2Img,
    alt: 'Acervo de livros infantis e teóricos de autoras e autores negros na Pretoteca Anastácia',
    tag: 'ACERVO & REPRESENTATIVIDADE',
    caption: 'Literatura negra e referências presentes no cotidiano.',
  },
  {
    id: 'pretoteca-gal-3',
    src: mediacaoLeituraImg,
    alt: 'Espaço de mediação de leitura com livros infantis afro-brasileiros, globo e cartaz COP das Crianças',
    tag: 'MEDIAÇÃO DE LEITURA',
    caption: 'Mediação de leitura que desperta diálogo, criatividade e protagonismo infantil.',
  },
  {
    id: 'pretoteca-gal-4',
    src: atividadesImg,
    alt: 'Crianças reunidas exibindo desenhos e pinturas desenvolvidos durante as oficinas',
    tag: 'APRENDIZADO & ARTE',
    caption: 'Conhecimento e expressão artística construídos coletivamente.',
  },
  {
    id: 'pretoteca-gal-5',
    src: culturaImg,
    alt: 'Roda cultural e educativa com crianças e educadora no pátio da Casa das Pretas',
    tag: 'ANCESTRALIDADE',
    caption: 'Vivência cultural conectada à memória e ao território.',
  },
  {
    id: 'pretoteca-gal-6',
    src: pretoteca1Img,
    alt: 'Espaço e entrada da Biblioteca Anastácia com pinturas e referências afro-brasileiras',
    tag: 'ESPAÇO DE MEMÓRIA',
    caption: 'Biblioteca comunitária e espaço de acolhimento.',
  },
]

export default function PretotecaAnastacia() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    document.title = 'Pretoteca Anastácia • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-pretoteca">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-pretoteca-hero" aria-label="Apresentação da Pretoteca Anastácia">
        <div className="cmn-pretoteca-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-hero__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-pretoteca-hero__content">
              {/* Eyebrow */}
              <div className="cmn-pretoteca-hero__eyebrow">
                <span>EDUCAÇÃO & MEMÓRIA</span>
                <svg
                  className="cmn-pretoteca-hero__wave"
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
              <h1 className="cmn-pretoteca-hero__title">
                Pretoteca<br />Anastácia
              </h1>

              {/* Texto de Apoio */}
              <p className="cmn-pretoteca-hero__desc">
                Um espaço de leitura, memória e letramento racial que aproxima crianças, jovens e a comunidade de referências negras, fortalecendo identidade, conhecimento e pertencimento no território.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-pretoteca-hero__meta">
                <span className="cmn-pretoteca-hero__meta-pill">COROADINHO</span>
                <span className="cmn-pretoteca-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#historia" className="cmn-pretoteca-hero__anchor" aria-label="Rolar para sobre a história da Pretoteca">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-pretoteca-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem do Hero */}
            <div className="cmn-pretoteca-hero__media">
              <div className="cmn-pretoteca-hero__image-frame">
                <img
                  src={aprendizadoImg}
                  alt="Sessão de leitura e vivência com educadora e crianças reunidas no pátio da Casa das Pretas"
                  className="cmn-pretoteca-hero__image"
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
      <section id="historia" className="cmn-pretoteca-historia" aria-label="História da Pretoteca Anastácia">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-historia__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-pretoteca-historia__left">
              <span className="cmn-pretoteca-badge">NOSSA HISTÓRIA</span>
              <h2 className="cmn-pretoteca-historia__title">
                Um espaço onde nossas<br />
                histórias também estão<br />
                nas estantes.
              </h2>
              <div className="cmn-pretoteca-historia__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-pretoteca-historia__right">
              <p className="cmn-pretoteca-historia__paragraph">
                A Pretoteca Anastácia nasce como um espaço dedicado à leitura, à memória e à valorização de referências negras dentro do território do Coroadinho.
              </p>

              <p className="cmn-pretoteca-historia__paragraph">
                Por meio dos livros, das atividades educativas e dos encontros, crianças, jovens e moradores têm contato com histórias, autores e personagens que ampliam repertórios e fortalecem o reconhecimento da população negra como produtora de conhecimento, cultura e memória.
              </p>

              <p className="cmn-pretoteca-historia__paragraph">
                Mais do que reunir livros, a Pretoteca constrói um espaço de encontro, formação e pertencimento, aproximando a literatura das experiências vividas no território.
              </p>

              <p className="cmn-pretoteca-historia__paragraph cmn-pretoteca-historia__paragraph--highlight">
                “Mais do que reunir livros, a Pretoteca constrói um espaço de encontro, formação e pertencimento.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. LEITURA E REPRESENTATIVIDADE (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-pretoteca-representatividade" aria-label="Leitura e Representatividade">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-representatividade__grid">
            {/* Coluna Esquerda: Fotografia de Leitura */}
            <div className="cmn-pretoteca-representatividade__media-col">
              <div className="cmn-pretoteca-representatividade__image-frame">
                <img
                  src={leituraImg}
                  alt="Criança concentrada na leitura de um livro com ilustrações que valorizam a identidade negra"
                  className="cmn-pretoteca-representatividade__image"
                  style={{ objectPosition: 'center 72%' }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-pretoteca-representatividade__content-col">
              <span className="cmn-pretoteca-badge">LEITURA & REPRESENTATIVIDADE</span>
              <h2 className="cmn-pretoteca-representatividade__title">
                Se reconhecer também<br />faz parte do aprendizado.
              </h2>

              <div className="cmn-pretoteca-representatividade__text-block">
                <p>
                  O acesso à literatura negra permite que crianças e jovens encontrem outras possibilidades de representação, conheçam trajetórias negras e reconheçam suas próprias histórias como parte fundamental da sociedade.
                </p>
                <p>
                  Na Pretoteca, a leitura se conecta à identidade, à ancestralidade e ao território. Cada livro pode abrir caminhos para novas perguntas, descobertas e formas de compreender o mundo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FAIXA EDITORIAL (Compacta & Discreta)
          ============================================================ */}
      <section className="cmn-pretoteca-faixa" aria-label="Eixos da Pretoteca Anastácia">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-faixa__track">
            <span className="cmn-pretoteca-faixa__word">LEITURA</span>
            <span className="cmn-pretoteca-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-pretoteca-faixa__word">MEMÓRIA</span>
            <span className="cmn-pretoteca-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-pretoteca-faixa__word">IDENTIDADE</span>
            <span className="cmn-pretoteca-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-pretoteca-faixa__word">REPRESENTATIVIDADE</span>
            <span className="cmn-pretoteca-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-pretoteca-faixa__word">TERRITÓRIO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. FORMAÇÃO E TERRITÓRIO (Texto à Esquerda / Imagem à Direita)
          ============================================================ */}
      <section className="cmn-pretoteca-formacao" aria-label="Formação e Território">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-formacao__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-pretoteca-formacao__content-col">
              <span className="cmn-pretoteca-badge">FORMAÇÃO & TERRITÓRIO</span>
              <h2 className="cmn-pretoteca-formacao__title">
                Ler o mundo para<br />transformar o território.
              </h2>

              <div className="cmn-pretoteca-formacao__text-block">
                <p>
                  As atividades da Pretoteca transformam a leitura em experiência coletiva. Rodas, encontros e ações educativas estimulam a curiosidade, a troca de conhecimentos e o contato com diferentes narrativas.
                </p>
                <p>
                  O espaço contribui para uma formação que reconhece a cultura negra, valoriza a memória da comunidade e fortalece crianças e jovens como sujeitos de suas próprias histórias.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Fotografia Cultural */}
            <div className="cmn-pretoteca-formacao__media-col">
              <div className="cmn-pretoteca-formacao__image-frame">
                <img
                  src={culturaImg}
                  alt="Educadora e crianças em roda cultural com berimbau no quintal da Casa das Pretas"
                  className="cmn-pretoteca-formacao__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. BLOCO DE DESTAQUES (3 Pilares Editoriais Integrados)
          ============================================================ */}
      <section className="cmn-pretoteca-pilares" aria-label="Pilares Fundamentais da Pretoteca">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-pilares__grid">
            {/* Pilar 1: Leitura */}
            <div className="cmn-pretoteca-pilares__item">
              <div className="cmn-pretoteca-pilares__icon-wrap">
                <BookOpen size={22} className="cmn-pretoteca-pilares__icon" />
              </div>
              <h3 className="cmn-pretoteca-pilares__title">LEITURA</h3>
              <p className="cmn-pretoteca-pilares__text">
                Acesso a histórias e referências negras que ampliam repertórios e fortalecem o gosto pelo conhecimento.
              </p>
            </div>

            {/* Pilar 2: Memória */}
            <div className="cmn-pretoteca-pilares__item">
              <div className="cmn-pretoteca-pilares__icon-wrap">
                <Bookmark size={22} className="cmn-pretoteca-pilares__icon" />
              </div>
              <h3 className="cmn-pretoteca-pilares__title">MEMÓRIA</h3>
              <p className="cmn-pretoteca-pilares__text">
                Valorização das narrativas, saberes e trajetórias históricas da população negra e periférica.
              </p>
            </div>

            {/* Pilar 3: Pertencimento */}
            <div className="cmn-pretoteca-pilares__item">
              <div className="cmn-pretoteca-pilares__icon-wrap">
                <Heart size={22} className="cmn-pretoteca-pilares__icon" />
              </div>
              <h3 className="cmn-pretoteca-pilares__title">PERTENCIMENTO</h3>
              <p className="cmn-pretoteca-pilares__text">
                Fortalecimento da autoimagem, da identidade ancestral e da relação afetiva com o território.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. GALERIA DE REGISTROS (Grid 3 Colunas no Desktop)
          ============================================================ */}
      <section className="cmn-pretoteca-galeria" aria-label="Galeria de imagens da Pretoteca Anastácia">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-galeria__wrapper">
            <div className="cmn-pretoteca-galeria__header">
              <span className="cmn-pretoteca-badge">REGISTROS</span>
              <h2 className="cmn-pretoteca-galeria__title">
                Histórias que também se constroem pela leitura.
              </h2>
              <p className="cmn-pretoteca-galeria__subtitle">
                Momentos de encontro, aprendizado e troca que fazem da Pretoteca um espaço vivo no território.
              </p>
            </div>

            {/* Grade Uniforme de 3 Colunas no Desktop (6 Imagens) */}
            <div className="cmn-pretoteca-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-pretoteca-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-pretoteca-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-pretoteca-galeria__img"
                      loading="lazy"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-pretoteca-galeria__caption-box">
                    <span className="cmn-pretoteca-galeria__tag">{item.tag}</span>
                    <p className="cmn-pretoteca-galeria__caption-text">{item.caption}</p>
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
          className="cmn-pretoteca-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-pretoteca-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-pretoteca-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-pretoteca-lightbox__image"
            />
            <div className="cmn-pretoteca-lightbox__info">
              <span className="cmn-pretoteca-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-pretoteca-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          8. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-pretoteca-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-pretoteca-cta__content">
            <span className="cmn-pretoteca-badge">HISTÓRIAS QUE CONTINUAM</span>
            <h2 className="cmn-pretoteca-cta__quote">
              Ler nossas histórias também é<br />
              <span className="cmn-pretoteca-cta__highlight">fortalecer quem somos.</span>
            </h2>
            <p className="cmn-pretoteca-cta__text">
              Leitura, memória e representatividade como caminhos para fortalecer identidades e ampliar horizontes no território.
            </p>

            <Link
              to="/#projetos"
              className="cmn-pretoteca-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-pretoteca-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
