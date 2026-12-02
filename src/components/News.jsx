import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Newspaper } from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import { fetchPublishedNews, normalizeNewsUrl } from '../lib/newsPublicService'
import './News.css'

// Imagens reais dos assets do projeto (fallback editorial local)
import casaDasPretas from '../assets/projetos/sub-pagina-nossoproposito/depois-casadaspretas.JPG'
import cineCoroadinho from '../assets/projetos/cine-coroadinho/cine1.jpg'
import pretoteca from '../assets/projetos/pretoteca/pretoteca1.jpg'

const MAX_HOME_CARDS = 3

/**
 * ============================================================
 * DADOS FIXOS DE FALLBACK - MATÉRIAS JORNALÍSTICAS
 * ============================================================
 * Mantidos no código para exibição imediata e resiliência caso
 * o Supabase esteja indisponível. Novas notícias publicadas pelo
 * painel administrativo entram automaticamente na frente.
 */
const FALLBACK_NEWS_DATA = [
  {
    id: 'news-1',
    category: 'Institucional',
    title: 'Casa das Pretas: representatividade, formação e empreendedorismo',
    date: '2024-06-05',
    dateDisplay: '05 JUN 2024',
    source: 'Portal Imirante.com',
    image: casaDasPretas,
    imageAlt: 'Fachada da Casa das Pretas após reforma, sede do Coletivo Mulheres Negras no Coroadinho',
    url: 'https://imirante.com/mirantenews/noticias/sao-luis/2024/06/02/casa-das-pretas-representatividade-formacao-e-empreendedorismo-entrelacados',
  },
  {
    id: 'news-2',
    category: 'Cultura',
    title: 'Primeira sala pública de cinema comunitário no Coroadinho',
    date: '2022-04-27',
    dateDisplay: '27 ABR 2022',
    source: 'Lupa do Bem',
    image: cineCoroadinho,
    imageAlt: 'Sessão de cinema comunitário no Cine Coroadinho, projeto do Coletivo Mulheres Negras',
    url: 'https://www.lupadobem.com/cine-coroadinho-no-maranhao-coletivo-mulheres/',
  },
  {
    id: 'news-3',
    category: 'Projeto',
    title: 'Lançamento do Projeto Caminhos das Pretas',
    date: '2022-04-21',
    dateDisplay: '21 ABR 2022',
    source: 'Jornal O Imparcial',
    image: pretoteca,
    imageAlt: 'Atividades do projeto Caminhos das Pretas com mulheres do Coroadinho',
    url: 'https://oimparcial.com.br/entretenimento-e-cultura/2022/04/projeto-caminhos-das-pretas-realiza-atividades-com-mulheres-no-coroadinho/',
  },
]

function mergeHomeNews(remoteNews) {
  if (!remoteNews.length) return FALLBACK_NEWS_DATA

  const seenUrls = new Set(remoteNews.map((item) => normalizeNewsUrl(item.url)))
  const remainingFallback = FALLBACK_NEWS_DATA.filter(
    (item) => !seenUrls.has(normalizeNewsUrl(item.url))
  )

  return [...remoteNews, ...remainingFallback].slice(0, MAX_HOME_CARDS)
}

/**
 * ============================================================
 * COMPONENTE NOTÍCIAS (#noticias)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Faixa editorial na Home conectada à tabela `news` do Supabase
 * (somente status = 'published') com fallback local garantido.
 * ============================================================
 */
export default function News() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [newsItems, setNewsItems] = useState(FALLBACK_NEWS_DATA)
  const [brokenImages, setBrokenImages] = useState({})

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let active = true

    fetchPublishedNews({ limit: MAX_HOME_CARDS })
      .then((remoteNews) => {
        if (!active || !remoteNews.length) return
        setNewsItems(mergeHomeNews(remoteNews))
      })
      .catch((err) => {
        console.warn('Não foi possível carregar notícias do Supabase, mantendo fallback local:', err)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <section
      id="noticias"
      ref={sectionRef}
      className={`cmn-news${isVisible ? ' cmn-news--visible' : ''}`}
      aria-label="Notícias e matérias na mídia"
    >
      <div className="cmn-news__container">
        {/* Cabeçalho - Eyebrow + Título + CTA */}
        <div className="cmn-news__header">
          <div className="cmn-news__header-content">
            <div className="cmn-news__eyebrow">
              <span className="cmn-news__eyebrow-wave" aria-hidden="true">〰</span>
              <span>NA MÍDIA</span>
            </div>
            <h2 className="cmn-news__title">
              O que acontece<br />por aqui.
            </h2>
            <p className="cmn-news__desc">
              Projetos, encontros e histórias que movimentam o território.
            </p>
          </div>

          {/* CTA - VER TODAS (leva para a rota /noticias) */}
          <Link
            to="/noticias"
            className="cmn-news__cta"
            aria-label="Ver todas as notícias"
            onMouseEnter={() => prefetchRoute('/noticias')}
            onFocus={() => prefetchRoute('/noticias')}
          >
            VER TODAS
            <ArrowRight className="cmn-news__cta-icon" aria-hidden="true" />
          </Link>
        </div>

        {/* Grade de Notícias - 3 colunas */}
        <div className="cmn-news__grid">
          {newsItems.map((news) => {
            const hasImage = Boolean(news.image) && !brokenImages[news.id]

            return (
              <a
                key={news.id}
                href={news.url}
                className="cmn-news__card"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ler matéria: ${news.title}`}
              >
                {/* Imagem com overlay ou capa editorial padrão quando sem foto */}
                <div
                  className={`cmn-news__card-media${
                    hasImage ? '' : ' cmn-news__card-media--placeholder'
                  }`}
                >
                  {hasImage ? (
                    <img
                      src={news.image}
                      alt={news.imageAlt}
                      className="cmn-news__card-img"
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [news.id]: true }))
                      }
                    />
                  ) : (
                    <div className="cmn-news__card-placeholder" aria-hidden="true">
                      <Newspaper size={34} strokeWidth={1.6} />
                      <span>CASA DAS PRETAS • NA MÍDIA</span>
                    </div>
                  )}
                  <div className="cmn-news__card-overlay" aria-hidden="true" />
                  <span className="cmn-news__card-category">{news.category}</span>
                </div>

                {/* Conteúdo textual */}
                <div className="cmn-news__card-body">
                  <h3 className="cmn-news__card-title">{news.title}</h3>

                  <div className="cmn-news__card-meta">
                    <span className="cmn-news__card-date">{news.dateDisplay}</span>
                    <span className="cmn-news__card-separator" aria-hidden="true" />
                    <span className="cmn-news__card-source">{news.source}</span>
                  </div>

                  <span className="cmn-news__card-link">
                    LEIA A MATÉRIA
                    <ArrowRight className="cmn-news__card-link-icon" aria-hidden="true" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
