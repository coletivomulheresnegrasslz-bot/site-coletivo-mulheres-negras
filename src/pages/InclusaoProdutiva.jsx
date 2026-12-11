import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowDown, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

// Assets do Projeto Inclusão Produtiva
import inclusaoHeroImg from '../assets/projetos/inclusao-produtiva/inclusao3.jpg'
import cursoEscritorioImg from '../assets/projetos/inclusao-produtiva/CURSO AUXILIAR DE ESCRITORIO.jpg'
import barbeiroImg from '../assets/projetos/inclusao-produtiva/barbeiro.jpeg'
import culinariaImg from '../assets/projetos/inclusao-produtiva/culinaria.PNG'
import inclusaoCosturaImg from '../assets/projetos/inclusao-produtiva/inclusao4.JPG'
import conclusaoCursoTrancaImg from '../assets/projetos/inclusao-produtiva/conclusão-curso-tranca.jpg'
import fotosFinal2Img from '../assets/projetos/inclusao-produtiva/fotos-finalpag2.jpg'

import './InclusaoProdutiva.css'

/**
 * Itens da Galeria Uniforme da Inclusão Produtiva (proporção 4/3 e legendas externas)
 */
const GALLERY_ITEMS = [
  {
    id: 'inclusao-gal-1',
    src: culinariaImg,
    alt: 'Instrutor e participantes em oficina prática de culinária preparando receitas na cozinha',
    tag: 'CULINÁRIA',
    caption: 'Oficinas práticas de culinária voltadas à autonomia e geração de renda.',
    objectPosition: 'center 62%',
  },
  {
    id: 'inclusao-gal-2',
    src: inclusaoCosturaImg,
    alt: 'Mulheres da comunidade em oficina prática de costura e artesanato com máquina de costura',
    tag: 'COSTURA',
    caption: 'Oficinas práticas de costura e produção de peças artesanais.',
    objectPosition: 'center 35%',
  },
  {
    id: 'inclusao-gal-3',
    src: conclusaoCursoTrancaImg,
    alt: 'Alunas e equipe do Coletivo exibindo certificados na conclusão do curso de tranças diante do mural da Casa das Pretas',
    tag: 'CERTIFICAÇÃO',
    caption: 'Conclusão do curso de tranças celebrando conquistas e novos caminhos.',
    objectPosition: 'center',
  },
  {
    id: 'inclusao-gal-4',
    src: fotosFinal2Img,
    alt: 'Grupo de alunas exibindo bolsas e peças artesanais produzidas durante a oficina de costura',
    tag: 'AUTONOMIA',
    caption: 'Ferramentas para fortalecer trajetórias e possibilidades de renda.',
    objectPosition: 'center',
  },
]

export default function InclusaoProdutiva() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    document.title = 'Inclusão Produtiva • Coletivo Mulheres Negras da Periferia'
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
    <div className="cmn-page-inclusao">
      {/* ============================================================
          1. HERO DO PROJETO (Layout 2 Colunas Equilibrado)
          ============================================================ */}
      <section className="cmn-inclusao-hero" aria-label="Apresentação do Projeto Inclusão Produtiva">
        <div className="cmn-inclusao-hero__glow" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-hero__grid">
            {/* Coluna Esquerda: Informações Textuais */}
            <div className="cmn-inclusao-hero__content">
              {/* Eyebrow */}
              <div className="cmn-inclusao-hero__eyebrow">
                <span>AUTONOMIA & RENDA</span>
                <svg
                  className="cmn-inclusao-hero__wave"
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
              <h1 className="cmn-inclusao-hero__title">
                Inclusão Produtiva
              </h1>

              {/* Subtítulo / Lead */}
              <p className="cmn-inclusao-hero__lead">
                Formação que abre<br />novos caminhos.
              </p>

              {/* Texto Descritivo Curto */}
              <p className="cmn-inclusao-hero__desc">
                Cursos, oficinas e capacitações voltadas à autonomia econômica, ao desenvolvimento de habilidades e à construção de novas possibilidades de renda.
              </p>

              {/* Meta Informativa */}
              <div className="cmn-inclusao-hero__meta">
                <span className="cmn-inclusao-hero__meta-pill">COROADINHO</span>
                <span className="cmn-inclusao-hero__meta-dot">•</span>
                <span>SÃO LUÍS - MA</span>
              </div>

              {/* Âncora de Navegação Suave */}
              <a href="#sobre" className="cmn-inclusao-hero__anchor" aria-label="Rolar para sobre o projeto Inclusão Produtiva">
                <span>CONHEÇA ESSA HISTÓRIA</span>
                <ArrowDown size={15} className="cmn-inclusao-hero__anchor-icon" />
              </a>
            </div>

            {/* Coluna Direita: Imagem Editorial Equilibrada */}
            <div className="cmn-inclusao-hero__media">
              <div className="cmn-inclusao-hero__image-frame">
                <img
                  src={inclusaoHeroImg}
                  alt="Mulheres reunidas em formação prática no quintal da Casa das Pretas"
                  className="cmn-inclusao-hero__image"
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
      <section id="sobre" className="cmn-inclusao-sobre" aria-label="Sobre a Inclusão Produtiva">
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-sobre__grid">
            {/* Coluna Esquerda: Título Editorial */}
            <div className="cmn-inclusao-sobre__left">
              <span className="cmn-inclusao-badge">SOBRE O PROJETO</span>
              <h2 className="cmn-inclusao-sobre__title">
                Conhecimento que<br />
                se transforma em autonomia.
              </h2>
              <div className="cmn-inclusao-sobre__accent-line" aria-hidden="true" />
            </div>

            {/* Coluna Direita: Parágrafos Editoriais */}
            <div className="cmn-inclusao-sobre__right">
              <p className="cmn-inclusao-sobre__paragraph">
                A Inclusão Produtiva reúne cursos, oficinas e processos de capacitação voltados ao desenvolvimento de habilidades, à autonomia econômica e à ampliação de oportunidades para mulheres do território.
              </p>

              <p className="cmn-inclusao-sobre__paragraph">
                As formações partem da realidade das participantes e combinam conhecimento, prática e troca de experiências, criando caminhos para o fortalecimento pessoal, profissional e coletivo.
              </p>

              <p className="cmn-inclusao-sobre__paragraph cmn-inclusao-sobre__paragraph--highlight">
                Mais do que aprender uma técnica, cada atividade busca fortalecer confiança, repertório e possibilidades de geração de renda, contribuindo para trajetórias mais autônomas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. FORMAÇÃO QUE GERA AUTONOMIA (Imagem à Esquerda / Texto à Direita)
          ============================================================ */}
      <section className="cmn-inclusao-formacao" aria-label="Formação que gera autonomia">
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-formacao__grid">
            {/* Coluna Esquerda: Fotografia de Sala / Formação */}
            <div className="cmn-inclusao-formacao__media-col">
              <div className="cmn-inclusao-formacao__image-frame">
                <img
                  src={cursoEscritorioImg}
                  alt="Turma reunida em sala durante o Curso de Auxiliar de Escritório com educadora, notebook e projeção"
                  className="cmn-inclusao-formacao__image"
                  style={{ objectPosition: 'center 72%' }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Coluna Direita: Conteúdo Editorial */}
            <div className="cmn-inclusao-formacao__content-col">
              <span className="cmn-inclusao-badge">FORMAÇÃO & OPORTUNIDADE</span>
              <h2 className="cmn-inclusao-formacao__title">
                Aprender também<br />é ampliar possibilidades.
              </h2>

              <div className="cmn-inclusao-formacao__text-block">
                <p>
                  As atividades são construídas como espaços de aprendizagem, troca e fortalecimento. Cada encontro aproxima conhecimento técnico e experiências do cotidiano, valorizando os saberes que as participantes já carregam.
                </p>
                <p>
                  O processo formativo busca desenvolver habilidades que possam ampliar oportunidades, fortalecer iniciativas próprias e contribuir para a autonomia econômica das mulheres.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. APRENDER NA PRÁTICA (Texto à Esquerda / Imagem à Direita)
          ============================================================ */}
      <section className="cmn-inclusao-pratica" aria-label="Aprender na prática">
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-pratica__grid">
            {/* Coluna Esquerda: Conteúdo Editorial */}
            <div className="cmn-inclusao-pratica__content-col">
              <span className="cmn-inclusao-badge">APRENDIZAGEM EM MOVIMENTO</span>
              <h2 className="cmn-inclusao-pratica__title">
                Da formação<br />para a prática.
              </h2>

              <div className="cmn-inclusao-pratica__text-block">
                <p>
                  A prática faz parte do processo de formação. Oficinas e atividades permitem experimentar técnicas, desenvolver habilidades e transformar o aprendizado em experiências concretas.
                </p>
                <p>
                  Esse processo fortalece a confiança das participantes e aproxima o conhecimento de possibilidades reais de atuação, trabalho e geração de renda.
                </p>
              </div>
            </div>

            {/* Coluna Direita: Imagem de Prática / Oficina */}
            <div className="cmn-inclusao-pratica__media-col">
              <div className="cmn-inclusao-pratica__image-frame">
                <img
                  src={barbeiroImg}
                  alt="Oficina prática de barbearia com instrutor orientando técnicas de corte ao ar livre na Casa das Pretas"
                  className="cmn-inclusao-pratica__image"
                  style={{ objectPosition: 'center 42%' }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. EIXOS DA INCLUSÃO PRODUTIVA (Faixa Editorial Compacta)
          ============================================================ */}
      <section className="cmn-inclusao-faixa" aria-label="Eixos da Inclusão Produtiva">
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-faixa__track">
            <span className="cmn-inclusao-faixa__word">FORMAÇÃO</span>
            <span className="cmn-inclusao-faixa__dot" aria-hidden="true">•</span>
            <span className="cmn-inclusao-faixa__word">AUTONOMIA</span>
            <span className="cmn-inclusao-faixa__dot" aria-hidden="true">•</span>
            <span className="cmn-inclusao-faixa__word">HABILIDADES</span>
            <span className="cmn-inclusao-faixa__dot" aria-hidden="true">•</span>
            <span className="cmn-inclusao-faixa__word">RENDA</span>
            <span className="cmn-inclusao-faixa__dot" aria-hidden="true">•</span>
            <span className="cmn-inclusao-faixa__word">PROTAGONISMO</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. GALERIA UNIFORME (2 × 2, Proporção 4/3 e Legendas Abaixo)
          ============================================================ */}
      <section className="cmn-inclusao-galeria" aria-label="Galeria de vivências da Inclusão Produtiva">
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-galeria__wrapper">
            <div className="cmn-inclusao-galeria__header">
              <span className="cmn-inclusao-badge">MEMÓRIAS & APRENDIZAGEM</span>
              <h2 className="cmn-inclusao-galeria__title">
                Saberes compartilhados, práticas e autonomia.
              </h2>
              <p className="cmn-inclusao-galeria__subtitle">
                Registros das formações, oficinas e momentos de desenvolvimento de habilidades na Casa das Pretas.
              </p>
            </div>

            {/* Grade Uniforme de 2 × 2 Colunas */}
            <div className="cmn-inclusao-galeria__grid">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="cmn-inclusao-galeria__item"
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveImage(item)}
                  aria-label={`Abrir imagem: ${item.tag}`}
                >
                  {/* Imagem Uniforme com Aspect Ratio 4/3 */}
                  <div className="cmn-inclusao-galeria__img-wrap">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="cmn-inclusao-galeria__img"
                      style={{ objectPosition: item.objectPosition }}
                      loading="lazy"
                    />
                  </div>

                  {/* Legenda Discreta Abaixo da Imagem */}
                  <div className="cmn-inclusao-galeria__caption-box">
                    <span className="cmn-inclusao-galeria__tag">{item.tag}</span>
                    <p className="cmn-inclusao-galeria__caption-text">{item.caption}</p>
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
          className="cmn-inclusao-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem em tela cheia"
        >
          <div className="cmn-inclusao-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              className="cmn-inclusao-lightbox__close"
              onClick={() => setActiveImage(null)}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="cmn-inclusao-lightbox__image"
            />
            <div className="cmn-inclusao-lightbox__info">
              <span className="cmn-inclusao-lightbox__tag">{activeImage.tag}</span>
              <p className="cmn-inclusao-lightbox__caption">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          7. ENCERRAMENTO / CTA OUTROS PROJETOS
          ============================================================ */}
      <section className="cmn-inclusao-cta" aria-label="Conheça outros projetos">
        <div className="cmn-institutional-container">
          <div className="cmn-inclusao-cta__content">
            <span className="cmn-inclusao-badge">CAMINHOS QUE CONTINUAM</span>
            <h2 className="cmn-inclusao-cta__quote">
              Autonomia também se constrói<br />
              com conhecimento, prática<br />
              <span className="cmn-inclusao-cta__highlight">e oportunidade.</span>
            </h2>
            <p className="cmn-inclusao-cta__text">
              Formação, prática e autonomia como caminhos para fortalecer mulheres e transformar trajetórias.
            </p>

            <Link
              to="/#projetos"
              className="cmn-inclusao-cta__btn"
              aria-label="Voltar para a lista de projetos do coletivo"
            >
              <span>CONHEÇA OUTROS PROJETOS</span>
              <ArrowRight size={18} className="cmn-inclusao-cta__arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
