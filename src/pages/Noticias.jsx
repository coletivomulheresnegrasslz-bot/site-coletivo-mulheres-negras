import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Newspaper, Calendar, Globe, FileText, Download } from 'lucide-react'
import clippingPdf from '../assets/Noticias/CLIPPING - COLETIVO MULHERS NEGRAS.pdf'
import { prefetchRoute } from '../routeLoaders'
import { isSupabaseConfigured } from '../lib/supabase'
import {
  fetchPublishedNews,
  getCachedPublishedNews,
  normalizeNewsUrl,
} from '../lib/newsPublicService'
import Footer from '../components/Footer'
import './Noticias.css'

const SKELETON_CARD_COUNT = 6

/**
 * ============================================================
 * DADOS REAIS DE MATÉRIAS NA MÍDIA (2021 - 2025)
 * ============================================================
 * Fonte: Clipping oficial do Coletivo Mulheres Negras (PDF)
 */
const NOTICIAS_DATA = [
  // ============================================================
  // 2025
  // ============================================================
  {
    id: 'noticia-2025-1',
    ano: '2025',
    data: '21 MAI 2025',
    titulo: 'Projeto Casa das Pretas - Quadro Resenha na Quebrada',
    veiculo: 'TV Mirante',
    url: 'https://g1.globo.com/ma/maranhao/videos-jmtv-1-edicao/video/veja-o-quadro-resenha-na-quebrada-13617395.ghtml',
    categoria: 'Institucional',
    imagem: null,
  },

  // ============================================================
  // 2024
  // ============================================================
  {
    id: 'noticia-2024-4',
    ano: '2024',
    data: '20 NOV 2024',
    titulo: 'Protagonismo feminino: Mulheres negras atuam no combate à fome',
    veiculo: 'G1 Maranhão',
    url: 'https://g1.globo.com/ma/maranhao/vem-ver-pequeno/noticia/2024/11/20/protagonismo-mulheres-negras-montam-coletivo-e-atuam-no-combate-a-fome-e-no-incentivo-a-educacao-na-maior-favela-do-nordeste-em-sao-luis.ghtml',
    categoria: 'Soberania Alimentar',
    imagem: null,
  },
  {
    id: 'noticia-2024-3',
    ano: '2024',
    data: '12 NOV 2024',
    titulo: "'Filhas de São Benedito' participa da Festa Literária das Favelas",
    veiculo: 'Portal Na Mira',
    url: 'https://imirante.com/entretenimento/sao-luis/2024/11/12/filhas-de-sao-benedito-participa-da-festa-literaria-das-favelas',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2024-2',
    ano: '2024',
    data: '04 JUL 2024',
    titulo: 'Zabumbada 2024: Festival reúne artistas maranhenses e convidados',
    veiculo: 'Jornal O Imparcial',
    url: 'https://oimparcial.com.br/noticias/2024/07/zabumbada-2024-festival-reune-artistas-maranhenses-e-convidados-nacionais-na-praca-das-merces/',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2024-1',
    ano: '2024',
    data: '05 JUN 2024',
    titulo: 'Casa das Pretas: representatividade, formação e empreendedorismo',
    veiculo: 'Portal Imirante.com',
    url: 'https://imirante.com/mirantenews/noticias/sao-luis/2024/06/02/casa-das-pretas-representatividade-formacao-e-empreendedorismo-entrelacados',
    categoria: 'Institucional',
    imagem: null,
  },

  // ============================================================
  // 2023
  // ============================================================
  {
    id: 'noticia-2023-1',
    ano: '2023',
    data: '17 AGO 2023',
    titulo: 'Oficina de direitos humanos no Coroadinho',
    veiculo: 'Ministério Público do Maranhão (MPMA)',
    url: 'https://www.mpma.mp.br/mpma-promove-oficina-de-direitos-humanos-no-coroadinho/',
    categoria: 'Direitos Humanos',
    imagem: null,
  },
  {
    id: 'noticia-2023-13',
    ano: '2023',
    data: '28 JUL 2023',
    titulo: 'Lançamento da Websérie Documental “Caminhos das Pretas”',
    veiculo: 'Agência Tambor',
    url: 'https://agenciatambor.net.br/cultura/caminho-das-pretas-no-coroadinho/',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2023-11',
    ano: '2023',
    data: '27 JUL 2023',
    titulo: 'Lançamento da Websérie Documental “Caminhos das Pretas”',
    veiculo: 'G1 Maranhão',
    url: 'https://g1.globo.com/ma/maranhao/cultura/noticia/2023/07/27/webserie-documental-caminhos-das-pretas-destaca-vivencias-de-mulheres-negras-em-bairros-de-sao-luis.ghtml',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2023-12',
    ano: '2023',
    data: '27 JUL 2023',
    titulo: 'Lançamento da Websérie Documental “Caminhos das Pretas”',
    veiculo: 'Portal Imirante.com',
    url: 'https://imirante.com/namira/sao-luis/2023/07/27/webserie-documental-caminhos-das-pretas-e-lancada-nesta-quinta-feira-27',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2023-2',
    ano: '2023',
    data: '25 JUL 2023',
    titulo: 'Programação Julho das Pretas 2023 (Do quilombo à favela...)',
    veiculo: 'JTV UFMA',
    url: 'https://www.youtube.com/watch?v=drEn5cZribs&list=PLT_SaDjHuTTLPUG6gRmitzpU3lxm8Ngtz&index=64',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2023-10',
    ano: '2023',
    data: '19 JUL 2023',
    titulo: 'Dicionário de Favelas Marielle Franco',
    veiculo: 'Wiki Favelas',
    url: 'https://wikifavelas.com.br/index.php/Coletivo_Mulheres_Negras_da_Periferia',
    categoria: 'Institucional',
    imagem: null,
  },
  {
    id: 'noticia-2023-14',
    ano: '2023',
    data: 'JUL 2023',
    titulo: '1º episódio Websérie - “Caminhos das Pretas”',
    veiculo: 'Pedal das Minas / Casa das Pretas',
    url: 'https://www.instagram.com/reel/CvZ_EuotE_v/?igsh=Zm51NGxqcXUzZTR5',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2023-3',
    ano: '2023',
    data: 'JUL 2023',
    titulo: 'Intercâmbio entre iniciativas coletivas apoiadas pelo Fundo Dema, no Maranhão',
    veiculo: 'Canal Fundo Dema',
    url: 'https://www.youtube.com/watch?v=WMOvf4lhD-0&t=51s',
    categoria: 'Território',
    imagem: null,
  },
  {
    id: 'noticia-2023-9',
    ano: '2023',
    data: '12 JUN 2023',
    titulo: 'Casa das Pretas',
    veiculo: 'TV UFMA - Programa Fala Comunidade',
    url: 'https://www.youtube.com/watch?v=dJbvftJXTmY&list=PLT_SaDjHuTTLFufnZjsCuIpdi7U2EnQ5U',
    categoria: 'Institucional',
    imagem: null,
  },
  {
    id: 'noticia-2023-4',
    ano: '2023',
    data: '27 ABR 2023',
    titulo: 'Reportagem sobre o Projeto Casa das Pretas',
    veiculo: 'JTV UFMA - Programa Fala Comunidade',
    url: 'https://www.youtube.com/watch?v=djbvftJXtMY&list=PLT_SaDjHuTTLufnZjsCulpdi7U2EnQ5U',
    categoria: 'Comunidade',
    imagem: null,
  },
  {
    id: 'noticia-2023-8',
    ano: '2023',
    data: '20 ABR 2023',
    titulo: 'Projeto Pretas Climáticas e a luta contra a injustiça e racismo ambiental',
    veiculo: 'Portal Agência de Notícias das Favelas - ANF',
    url: 'https://www.anf.org.br/projeto-pretas-climaticas-luta-contra-injustica-e-racismo-ambiental-na-periferia-de-sao-luis-ma/',
    categoria: 'Clima',
    imagem: null,
  },
  {
    id: 'noticia-2023-5',
    ano: '2023',
    data: '11 MAR 2023',
    titulo: 'Dia da mulher maranhense',
    veiculo: 'Rede Globo / TV Mirante - Programa Daqui',
    url: 'https://redeglobo.globo.com/ma/tvmirante/noticia/daqui-vai-exibe-homenagens-ao-dia-internacional-da-mulher-e-ao-dia-da-mulher-da-maranhense.ghtml',
    categoria: 'Institucional',
    imagem: null,
  },
  {
    id: 'noticia-2023-7',
    ano: '2023',
    data: '06 MAR 2023',
    titulo: 'Entrevista Rádio Timbiras - Programa Comando da Manhã',
    veiculo: 'Rádio Timbiras',
    url: 'https://www.youtube.com/watch?v=-j6k-PvFpBI',
    categoria: 'Entrevista',
    imagem: null,
  },
  {
    id: 'noticia-2023-6',
    ano: '2023',
    data: 'MAR 2023',
    titulo: 'Vídeo Projeto “A favela tá no Clima”',
    veiculo: 'Canal Casa das Pretas SLZ',
    url: 'https://www.youtube.com/watch?v=Zwt0RTJj1hw',
    categoria: 'Clima',
    imagem: null,
  },

  // ============================================================
  // 2022
  // ============================================================
  {
    id: 'noticia-2022-5',
    ano: '2022',
    data: '13 MAI 2022',
    titulo: 'Reportagem sobre o Projeto Caminhos das Pretas',
    veiculo: 'Rádio Universidade FM',
    url: 'http://www.universidadefm.ufma.br/jornalismo106/boletins-jornalisticos/projeto-caminhos-das-pretas-promove-mais-um-dia-de-atividades-no-bairro-coroadinho/',
    categoria: 'Projeto',
    imagem: null,
  },
  {
    id: 'noticia-2022-4',
    ano: '2022',
    data: '04 MAI 2022',
    titulo: 'Entrevista sobre Projeto Caminhos das Pretas',
    veiculo: 'Programa Band Mulher - Band',
    url: 'https://www.youtube.com/watch?v=bngJp2LYpwk',
    categoria: 'Entrevista',
    imagem: null,
  },
  {
    id: 'noticia-2022-1',
    ano: '2022',
    data: '27 ABR 2022',
    titulo: 'Primeira sala pública de cinema comunitário no Coroadinho',
    veiculo: 'Lupa do Bem',
    url: 'https://www.lupadobem.com/cine-coroadinho-no-maranhao-coletivo-mulheres/',
    categoria: 'Cultura',
    imagem: null,
  },
  {
    id: 'noticia-2022-3',
    ano: '2022',
    data: '22 ABR 2022',
    titulo: 'Lançamento do Projeto Caminhos das Pretas',
    veiculo: 'Blog Ed Wilson Araújo',
    url: 'https://edwilsonaraujo.com/2022/04/22/pedaladas-de-mulheres-negras-pela-igualdade-e-justica/',
    categoria: 'Projeto',
    imagem: null,
  },
  {
    id: 'noticia-2022-2',
    ano: '2022',
    data: '21 ABR 2022',
    titulo: 'Lançamento do Projeto Caminhos das Pretas',
    veiculo: 'Jornal O Imparcial',
    url: 'https://oimparcial.com.br/entretenimento-e-cultura/2022/04/projeto-caminhos-das-pretas-realiza-atividades-com-mulheres-no-coroadinho/',
    categoria: 'Projetos',
    imagem: null,
  },
  {
    id: 'noticia-2022-6',
    ano: '2022',
    data: '20 ABR 2022',
    titulo: 'Juliana - referência ativismo social',
    veiculo: 'O Estadão',
    url: 'https://mobilidade.estadao.com.br/na-perifa/na-maior-favela-do-nordeste-ju-do-coroadinho-e-referencia-social/',
    categoria: 'Território',
    imagem: null,
  },

  // ============================================================
  // 2021
  // ============================================================
  {
    id: 'noticia-2021-1',
    ano: '2021',
    data: '17 AGO 2021',
    titulo: 'Campanha de combate à fome (União - MA)',
    veiculo: 'TV UFMA - Programa Fala Comunidade',
    url: 'https://www.youtube.com/watch?v=G5eCmeBnyZ8',
    categoria: 'Soberania Alimentar',
    imagem: null,
  },
  {
    id: 'noticia-2021-2',
    ano: '2021',
    data: '08 JUN 2021',
    titulo: 'Campanha contra fome de mulheres no Coroadinho',
    veiculo: 'Jornal O Imparcial',
    url: 'https://banca.oimparcial.com.br/oimparcial/2021/06/43290/',
    categoria: 'Soberania Alimentar',
    imagem: null,
  },
]

function mergeAllNews(remoteNews) {
  if (!remoteNews.length) return NOTICIAS_DATA

  const mappedRemote = remoteNews.map((item) => ({
    id: item.id,
    ano: item.year || String(new Date().getFullYear()),
    data: item.dateDisplay,
    titulo: item.title,
    subtitulo: item.subtitle,
    veiculo: item.source,
    url: item.url,
    categoria: item.category,
    imagem: item.image,
    publicationType: item.publicationType,
    isInternal: item.isInternal,
    internalPath: item.internalPath,
  }))

  const seenUrls = new Set(
    mappedRemote.map((item) => normalizeNewsUrl(item.url)).filter(Boolean)
  )
  const seenTitles = new Set(
    mappedRemote.map((item) => `${(item.titulo || '').trim().toLowerCase()}|${item.data}`)
  )

  const remainingLocal = NOTICIAS_DATA.filter((item) => {
    const normalizedUrl = normalizeNewsUrl(item.url)
    if (normalizedUrl && seenUrls.has(normalizedUrl)) return false
    return !seenTitles.has(`${(item.titulo || '').trim().toLowerCase()}|${item.data}`)
  })

  return [...mappedRemote, ...remainingLocal]
}

/**
 * Página Institucional: Notícias e Na Mídia (/noticias)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 */
export default function Noticias() {
  const [filtroAtivo, setFiltroAtivo] = useState('TODAS')
  const [initialState] = useState(() => {
    const cached = getCachedPublishedNews()
    return {
      noticias: cached !== null ? mergeAllNews(cached) : NOTICIAS_DATA,
      loading: isSupabaseConfigured && cached === null,
    }
  })
  const [noticias, setNoticias] = useState(initialState.noticias)
  const [loadingRemote, setLoadingRemote] = useState(initialState.loading)
  const [brokenImages, setBrokenImages] = useState({})

  useEffect(() => {
    document.title = 'Na Mídia • Histórias que ganharam voz • Coletivo Mulheres Negras da Periferia'
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined

    let active = true

    fetchPublishedNews({ limit: 200 })
      .then((remoteNews) => {
        if (!active) return
        setNoticias(mergeAllNews(remoteNews))
      })
      .catch((err) => {
        console.warn('Não foi possível carregar notícias do Supabase, mantendo acervo local:', err)
      })
      .finally(() => {
        if (active) {
          setLoadingRemote(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const filtrosDisponiveis = useMemo(() => {
    const anos = Array.from(new Set(noticias.map((item) => item.ano).filter(Boolean))).sort(
      (a, b) => Number(b) - Number(a)
    )
    return ['TODAS', ...anos]
  }, [noticias])

  const noticiasFiltradas =
    filtroAtivo === 'TODAS'
      ? noticias
      : noticias.filter((item) => item.ano === filtroAtivo)

  return (
    <div className="cmn-page-noticias">
      {/* ============================================================
          1. HERO EDITORIAL
          ============================================================ */}
      <section className="cmn-noticias-hero" aria-label="Apresentação de Notícias">
        <div className="cmn-noticias-hero__bg-accent" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-noticias-hero__content">
            <div className="cmn-noticias-hero__eyebrow">
              <span className="cmn-noticias-hero__eyebrow-wave" aria-hidden="true">〰</span>
              <span>NA MÍDIA</span>
            </div>

            <h1 className="cmn-noticias-hero__title">
              Histórias que<br />
              <span className="cmn-noticias-hero__title-highlight">ganharam voz.</span>
            </h1>

            <p className="cmn-noticias-hero__desc">
              Registros, reportagens e artigos que amplificam a voz e as conquistas do Coletivo na imprensa e em canais parceiros.
            </p>

            <div className="cmn-noticias-hero__graphic" aria-hidden="true">
              <span className="cmn-noticias-hero__graphic-dot" />
              <span className="cmn-noticias-hero__graphic-line" />
              <span className="cmn-noticias-hero__graphic-dot cmn-noticias-hero__graphic-dot--orange" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. CLIPPING COMPLETO, FILTROS E GRADE DE NOTÍCIAS
          ============================================================ */}
      <section className="cmn-noticias-section" aria-label="Lista de Matérias">
        <div className="cmn-institutional-container">
          {/* Bloco de Download do Clipping Oficial em PDF */}
          <aside className="cmn-noticias-clipping" aria-label="Download do clipping oficial de notícias">
            <div className="cmn-noticias-clipping__info">
              <div className="cmn-noticias-clipping__icon-wrap" aria-hidden="true">
                <FileText size={24} />
              </div>
              <div className="cmn-noticias-clipping__text">
                <span className="cmn-noticias-clipping__eyebrow">CLIPPING OFICIAL • PDF COMPLETO</span>
                <h2 className="cmn-noticias-clipping__title">
                  Acervo completo de matérias na imprensa
                </h2>
                <p className="cmn-noticias-clipping__desc">
                  Baixe o clipping em PDF com o compilado de reportagens, entrevistas e registros do
                  Coletivo Mulheres Negras da Periferia na mídia.
                </p>
              </div>
            </div>

            <div className="cmn-noticias-clipping__actions">
              <a
                href={clippingPdf}
                download="Clipping-Coletivo-Mulheres-Negras.pdf"
                className="cmn-noticias-clipping__btn"
              >
                <Download size={17} className="cmn-noticias-clipping__btn-icon" aria-hidden="true" />
                <span>BAIXAR CLIPPING (PDF)</span>
              </a>
              <span className="cmn-noticias-clipping__meta">Arquivo PDF • 20,5 MB</span>
            </div>
          </aside>

          {/* Barra de Filtros */}
          {loadingRemote ? (
            <div className="cmn-noticias-filters cmn-noticias-filters--skeleton" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span key={idx} className="cmn-noticias-skeleton__pill" />
              ))}
            </div>
          ) : (
            <div className="cmn-noticias-filters" role="tablist" aria-label="Filtrar matérias por ano">
              {filtrosDisponiveis.map((ano) => (
                <button
                  key={ano}
                  type="button"
                  role="tab"
                  aria-selected={filtroAtivo === ano}
                  className={`cmn-noticias-filter-btn ${filtroAtivo === ano ? 'cmn-noticias-filter-btn--active' : ''
                    }`}
                  onClick={() => setFiltroAtivo(ano)}
                >
                  {ano}
                </button>
              ))}
            </div>
          )}

          {/* Grade de Matérias - 3 colunas desktop, 2 tablet, 1 mobile */}
          {loadingRemote ? (
            <div className="cmn-noticias-grid" role="status" aria-label="Carregando matérias">
              {Array.from({ length: SKELETON_CARD_COUNT }).map((_, idx) => (
                <div key={idx} className="cmn-noticias-card cmn-noticias-card--skeleton" aria-hidden="true">
                  <div className="cmn-noticias-skeleton__media" />
                  <div className="cmn-noticias-card__body">
                    <div className="cmn-noticias-skeleton__line cmn-noticias-skeleton__line--meta" />
                    <div className="cmn-noticias-skeleton__line cmn-noticias-skeleton__line--title" />
                    <div className="cmn-noticias-skeleton__line cmn-noticias-skeleton__line--title-short" />
                    <div className="cmn-noticias-skeleton__line cmn-noticias-skeleton__line--cta" />
                  </div>
                </div>
              ))}
            </div>
          ) : noticiasFiltradas.length > 0 ? (
            <div className="cmn-noticias-grid">
              {noticiasFiltradas.map((noticia, idx) => {
                const showPhoto = Boolean(noticia.imagem) && !brokenImages[noticia.id]

                return (
                  <article key={noticia.id} className="cmn-noticias-card">
                    {showPhoto ? (
                      <div className="cmn-noticias-card__media">
                        <img
                          src={noticia.imagem}
                          alt={`Imagem da matéria: ${noticia.titulo}`}
                          className="cmn-noticias-card__img"
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          decoding="async"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [noticia.id]: true }))
                          }
                        />
                        <div className="cmn-noticias-card__media-overlay" aria-hidden="true" />
                        <span className="cmn-noticias-card__media-cat">{noticia.categoria}</span>
                        <span className="cmn-noticias-card__year-badge cmn-noticias-card__year-badge--overlay">
                          {noticia.ano}
                        </span>
                      </div>
                    ) : (
                      <div className="cmn-noticias-card__header">
                        <div className="cmn-noticias-card__editorial-tag">
                          <Newspaper size={14} aria-hidden="true" className="cmn-noticias-card__icon" />
                          <span>{noticia.categoria}</span>
                        </div>
                        <span className="cmn-noticias-card__year-badge">{noticia.ano}</span>
                      </div>
                    )}

                    {/* Corpo do Card */}
                    <div className="cmn-noticias-card__body">
                      {/* Meta: Data e Veículo */}
                      <div className="cmn-noticias-card__meta">
                        <span className="cmn-noticias-card__date">
                          <Calendar size={13} aria-hidden="true" className="cmn-noticias-card__meta-icon" />
                          {noticia.data}
                        </span>
                        <span className="cmn-noticias-card__meta-divider" aria-hidden="true">•</span>
                        <span className="cmn-noticias-card__source">
                          <Globe size={13} aria-hidden="true" className="cmn-noticias-card__meta-icon" />
                          {noticia.veiculo}
                        </span>
                      </div>

                      {/* Título da Matéria */}
                      <h2 className="cmn-noticias-card__title">{noticia.titulo}</h2>

                      {noticia.subtitulo && (
                        <p className="cmn-noticias-card__subtitle">{noticia.subtitulo}</p>
                      )}

                      {/* Link de Ação */}
                      <div className="cmn-noticias-card__footer">
                        {noticia.isInternal && noticia.internalPath ? (
                          <Link
                            to={noticia.internalPath}
                            className="cmn-noticias-card__link cmn-noticias-card__link--internal"
                            aria-label={`Ler publicação: ${noticia.titulo}`}
                            onMouseEnter={() => prefetchRoute('/noticias/:id')}
                            onFocus={() => prefetchRoute('/noticias/:id')}
                          >
                            <span>LER PUBLICAÇÃO</span>
                            <ArrowRight size={16} className="cmn-noticias-card__link-arrow" aria-hidden="true" />
                          </Link>
                        ) : (
                          <a
                            href={noticia.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cmn-noticias-card__link"
                            aria-label={`Ler matéria: ${noticia.titulo} no ${noticia.veiculo} (abre em nova aba)`}
                          >
                            <span>LER MATÉRIA</span>
                            <ArrowUpRight size={16} className="cmn-noticias-card__link-arrow" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="cmn-noticias-empty">
              <p className="cmn-noticias-empty__text">
                Nenhuma matéria encontrada para o filtro <strong>{filtroAtivo}</strong>.
              </p>
              <button
                type="button"
                className="cmn-noticias-empty__btn"
                onClick={() => setFiltroAtivo('TODAS')}
              >
                Ver todas as matérias
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer padrão institucional */}
      <Footer />
    </div>
  )
}
