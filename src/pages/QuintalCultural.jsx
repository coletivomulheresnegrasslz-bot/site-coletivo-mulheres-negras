import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets otimizados do Projeto Quintal Cultural
import quintalCelebracaoImg from '../assets/projetos/Quintal cultural/web/quintal-1.webp'
import quintalTeatroImg from '../assets/projetos/Quintal cultural/web/quintal-2.webp'
import quintalInfanciaImg from '../assets/projetos/Quintal cultural/web/quintal-3.webp'
import quintalPlateiaImg from '../assets/projetos/Quintal cultural/web/quintal-4.webp'
import quintalDebateImg from '../assets/projetos/Quintal cultural/web/quintal-5.webp'
import quintalCrasAtendimentoImg from '../assets/projetos/Quintal cultural/web/quintal-6.webp'
import quintalCrasAcaoImg from '../assets/projetos/Quintal cultural/web/quintal-7.webp'
import quintalMuralImg from '../assets/projetos/Quintal cultural/web/quintal-8.webp'
import quintalCulturaAcessoImg from '../assets/projetos/Quintal cultural/cultura-acesso.jpg'

import './QuintalCultural.css'

/**
 * Itens da Galeria Uniforme do Quintal Cultural (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'quintal-gal-1',
    src: quintalCelebracaoImg,
    alt: 'Comunidade, jovens e lideranças reunidos com braços erguidos celebrando no Quintal Cultural da Casa das Pretas',
    tag: 'CELEBRAÇÃO',
    caption: 'Comunidade reunida em noite de encontro, alegria e celebração coletiva.',
    objectPosition: 'center 60%',
  },
  {
    id: 'quintal-gal-2',
    src: quintalInfanciaImg,
    alt: 'Espetáculo teatral infantil com palhaçaria e crianças assistindo atentas no Quintal Cultural',
    tag: 'ARTE & INFÂNCIA',
    caption: 'Espetáculos cênicos que aproximam crianças e famílias do universo das artes.',
    objectPosition: 'center 52%',
  },
  {
    id: 'quintal-gal-3',
    src: quintalDebateImg,
    alt: 'Encontro comunitário noturno sob a mangueira com público reunido ouvindo falas no palco do Quintal Cultural',
    tag: 'DIÁLOGO & FORMAÇÃO',
    caption: 'Rodas de conversa, debates e encontros formativos sob a mangueira da Casa das Pretas.',
    objectPosition: 'center 68%',
  },
  {
    id: 'quintal-gal-4',
    src: quintalCrasAtendimentoImg,
    alt: 'Equipe técnica realizando atendimentos e cadastros durante ação do CRAS na Casa das Pretas',
    tag: 'CIDADANIA',
    caption: 'Atendimentos sociais e ações integradas que aproximam direitos das famílias do território.',
    objectPosition: 'center 35%',
  },
  {
    id: 'quintal-gal-5',
    src: quintalMuralImg,
    alt: 'Mural na parede amarela do Quintal Cultural com a frase: Aqui todxs são bem vindxs mas pessoas pretas têm privilégios!',
    tag: 'IDENTIDADE',
    caption: 'Mural do Quintal reafirmando o acolhimento e o protagonismo da população negra.',
    objectPosition: 'center 46%',
  },
  {
    id: 'quintal-gal-6',
    src: quintalCulturaAcessoImg,
    alt: 'Plateia de diferentes gerações reunida à noite sob as luzes e a mangueira do Quintal Cultural com a faixa do Coletivo Mulheres Negras da Periferia',
    tag: 'CULTURA',
    caption: 'Noites abertas que ampliam o acesso à cultura e celebram a arte no território.',
    objectPosition: 'center 90%',
  },
]

export default function QuintalCultural() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    document.title = 'Quintal Cultural • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-quintal">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-quintal-hero" aria-label="Apresentação do Projeto Quintal Cultural">
        <div className="cmn-quintal-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-quintal-hero__content">
              {/* Eyebrow */}
              <div className="cmn-quintal-hero__eyebrow">
                <span>CULTURA & CONVIVÊNCIA</span>
                <svg
                  className="cmn-quintal-hero__wave"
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
              <h1 className="cmn-quintal-hero__title">
                Quintal<br />Cultural
              </h1>

              {/* Texto de Apoio */}
              <p className="cmn-quintal-hero__desc">
                O coração aberto da Casa das Pretas: um espaço vivo de encontro, arte, formação, cidadania e acolhimento comunitário no território do Coroadinho.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-quintal-hero__meta">
                <span className="cmn-quintal-hero__meta-pill">COROADINHO</span>
                <span className="cmn-quintal-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#historia" className="cmn-quintal-hero__anchor" aria-label="Rolar para sobre a história do Quintal Cultural">
                <span>CONHEÇA ESSE ESPAÇO</span>
                <ArrowDown size={15} className="cmn-quintal-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-quintal-hero__media">
              <div className="cmn-quintal-hero__image-frame">
                <img
                  src={quintalCelebracaoImg}
                  alt="Moradores, jovens e integrantes do Coletivo Mulheres Negras celebrando no Quintal Cultural"
                  className="cmn-quintal-hero__image"
                  style={{ objectPosition: 'center 60%' }}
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
      <section id="historia" className="cmn-quintal-historia" aria-label="História do Quintal Cultural">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-historia__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-quintal-historia__left">
              <span className="cmn-quintal-badge">NOSSO ESPAÇO</span>
              <h2 className="cmn-quintal-historia__title">
                Um quintal onde a<br />
                comunidade se encontra.
              </h2>
              <div className="cmn-quintal-historia__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-quintal-historia__right">
              <p className="cmn-quintal-historia__paragraph">
                O Quintal Cultural é o espaço comunitário a céu aberto da Casa das Pretas, pensado para acolher a diversidade de vivências, expressões artísticas e encontros que pulsam no Coroadinho.
              </p>

              <p className="cmn-quintal-historia__paragraph">
                Sob a sombra da mangueira e as luzes do quintal, crianças, jovens, mulheres e famílias compartilham apresentações teatrais, rodas culturais, celebrações populares, debates e ações de cidadania que fortalecem o vínculo com o território.
              </p>

              <p className="cmn-quintal-historia__paragraph">
                Mais do que um lugar físico, o Quintal Cultural afirma o direito da periferia ao lazer, à beleza, à produção artística e à ocupação afetiva de espaços seguros construídos pela própria comunidade.
              </p>

              <p className="cmn-quintal-historia__paragraph cmn-quintal-historia__paragraph--highlight">
                “Um território de portas abertas onde cultura, cuidado e cidadania caminham juntos todos os dias.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. ARTE & CULTURA NO TERRITÓRIO (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-quintal-arte" aria-label="Arte e cultura no território">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-arte__grid">
            {/* Coluna Esquerda: Fotografia de Espetáculo no Quintal */}
            <div className="cmn-quintal-arte__media-col">
              <div className="cmn-quintal-arte__image-frame">
                <img
                  src={quintalTeatroImg}
                  alt="Apresentação teatral sob a mangueira do Quintal Cultural com crianças e famílias na plateia"
                  className="cmn-quintal-arte__image"
                  style={{ objectPosition: 'center 55%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-quintal-arte__content-col">
              <span className="cmn-quintal-badge">ARTE & PALCO ABERTO</span>
              <h2 className="cmn-quintal-arte__title">
                A arte viva dentro<br />do próprio território.
              </h2>

              <div className="cmn-quintal-arte__text-block">
                <p>
                  No Quintal Cultural, o palco nasce perto de casa. Teatro, palhaçaria, música, rodas de tambor e apresentações populares ganham vida em contato direto com crianças, adolescentes e famílias do bairro.
                </p>
                <p>
                  Cada programação democratiza o acesso à cultura e transforma o quintal em espaço de encantamento, fruição estética e reconhecimento dos artistas e saberes locais.
                </p>
                <p>
                  Quando a arte ocupa o território, novas imaginações se abrem e o direito à cultura se torna parte do cotidiano comunitário.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. FAIXA EDITORIAL (Compacta & Discreta)
          ============================================================ */}
      <section className="cmn-quintal-faixa" aria-label="Pilares do Quintal Cultural">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-faixa__track">
            <span className="cmn-quintal-faixa__word">CULTURA</span>
            <span className="cmn-quintal-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-quintal-faixa__word">ENCONTRO</span>
            <span className="cmn-quintal-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-quintal-faixa__word">ARTE</span>
            <span className="cmn-quintal-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-quintal-faixa__word">CIDADANIA</span>
            <span className="cmn-quintal-faixa__dot" aria-hidden="true">✦</span>
            <span className="cmn-quintal-faixa__word">ACOLHIMENTO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. CONVIVÊNCIA & ACOLHIMENTO (Texto à Esquerda / Imagem à Direita)
          ============================================================ */}
      <section className="cmn-quintal-convivencia" aria-label="Convivência e acolhimento comunitário">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-convivencia__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-quintal-convivencia__content-col">
              <span className="cmn-quintal-badge">ENCONTRO COMUNITÁRIO</span>
              <h2 className="cmn-quintal-convivencia__title">
                Um lugar de escuta,<br />afeto e pertencimento.
              </h2>

              <div className="cmn-quintal-convivencia__text-block">
                <p>
                  Mais do que receber eventos, o Quintal Cultural reúne diferentes gerações em torno da escuta e da convivência. Avós, mães, jovens e crianças compartilham o mesmo espaço em noites de conversa, troca e celebração.
                </p>
                <p>
                  É nesse encontro cotidiano que os vínculos se fortalecem, a memória coletiva é cultivada e a comunidade se reconhece como protagonista de sua própria história.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Imagem da Comunidade Reunida */}
            <div className="cmn-quintal-convivencia__media-col">
              <div className="cmn-quintal-convivencia__image-frame">
                <img
                  src={quintalPlateiaImg}
                  alt="Moradores de diferentes gerações reunidos em encontro comunitário sob as luzes do Quintal Cultural"
                  className="cmn-quintal-convivencia__image"
                  style={{ objectPosition: 'center 68%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. CIDADANIA & REDE DE CUIDADO (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-quintal-cidadania" aria-label="Cidadania e ações sociais no Quintal Cultural">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-cidadania__grid">
            {/* Coluna Esquerda: Fotografia Ação CRAS */}
            <div className="cmn-quintal-cidadania__media-col">
              <div className="cmn-quintal-cidadania__image-frame">
                <img
                  src={quintalCrasAcaoImg}
                  alt="Ação comunitária do CRAS Coroadinho realizada na Casa das Pretas diante do estandarte do Coletivo"
                  className="cmn-quintal-cidadania__image"
                  style={{ objectPosition: 'center 42%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-quintal-cidadania__content-col">
              <span className="cmn-quintal-badge">CIDADANIA & DIREITOS</span>
              <h2 className="cmn-quintal-cidadania__title">
                Cultura que também<br />aproxima direitos.
              </h2>

              <div className="cmn-quintal-cidadania__text-block">
                <p>
                  O Quintal Cultural também funciona como ponte entre a comunidade e as políticas públicas. Em parceria com serviços como o CRAS Coroadinho e outras frentes institucionais, o espaço recebe mutirões de atendimento, orientação e garantia de direitos.
                </p>
                <p>
                  Ao integrar cultura, acolhimento e cidadania no mesmo território, a Casa das Pretas fortalece redes de cuidado e facilita o acesso das famílias a serviços essenciais com dignidade e respeito.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. GALERIA UNIFORME (3 Colunas no Desktop, 6 Imagens 4/3)
          ============================================================ */}
      <section className="cmn-quintal-galeria" aria-label="Galeria de imagens do Quintal Cultural">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-galeria__wrapper">
            <div className="cmn-quintal-galeria__header">
              <span className="cmn-quintal-badge">REGISTROS</span>
              <h2 className="cmn-quintal-galeria__title">
                O Quintal Cultural em movimento.
              </h2>
              <p className="cmn-quintal-galeria__subtitle">
                Espetáculos, encontros comunitários, ações de cidadania e memórias construídas coletivamente na Casa das Pretas.
              </p>
            </div>

            {/* Grade Uniforme de 3 Colunas no Desktop */}
            <div className="cmn-quintal-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-quintal-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-quintal-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-quintal-galeria__img"
                      style={{ objectPosition: item.objectPosition || 'center' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-quintal-galeria__caption-box">
                    <span className="cmn-quintal-galeria__tag">{item.tag}</span>
                    <p className="cmn-quintal-galeria__caption-text">{item.caption}</p>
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
          className="cmn-quintal-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-quintal-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-quintal-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-quintal-lightbox__image"
            />
            <div className="cmn-quintal-lightbox__info">
              <span className="cmn-quintal-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-quintal-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          8. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-quintal-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-quintal-cta__content">
            <span className="cmn-quintal-badge">TERRITÓRIO VIVO</span>
            <h2 className="cmn-quintal-cta__quote">
              Quando a comunidade se encontra,<br />
              <span className="cmn-quintal-cta__highlight">o quintal vira transformação.</span>
            </h2>
            <p className="cmn-quintal-cta__text">
              Cultura, convivência e acesso a direitos fortalecendo vínculos e abrindo caminhos no coração do Coroadinho.
            </p>

            <Link
              to="/#projetos"
              className="cmn-quintal-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-quintal-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
