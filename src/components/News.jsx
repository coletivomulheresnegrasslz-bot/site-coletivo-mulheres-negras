import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Newspaper } from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import { isSupabaseConfigured } from '../lib/supabase'
import {
  fetchPublishedNews,
  getCachedPublishedNews,
  normalizeNewsUrl,
} from '../lib/newsPublicService'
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
 * o Supabase esteja indisponível. Novas notícias externas e
 * publicações próprias publicadas pelo painel entram na frente.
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
    publicationType: 'external',
    isInternal: false,
    internalPath: null,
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
    publicationType: 'external',
    isInternal: false,
    internalPath: null,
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
    publicationType: 'external',
    isInternal: false,
    internalPath: null,
  },
]

function makeTitleDateKey(title, date) {
  return `${(title || '').trim().toLowerCase()}|${(date || '').slice(0, 10)}`
}

function mergeHomeNews(remoteNews) {
  if (!remoteNews.length) return FALLBACK_NEWS_DATA

  const seenUrls = new Set(
    remoteNews.map((item) => normalizeNewsUrl(item.url)).filter(Boolean)
  )
  const seenKeys = new Set(
    remoteNews.map((item) => makeTitleDateKey(item.title, item.date))
  )

  const remainingFallback = FALLBACK_NEWS_DATA.filter((item) => {
    const normalizedUrl = normalizeNewsUrl(item.url)
    if (normalizedUrl && seenUrls.has(normalizedUrl)) return false
    return !seenKeys.has(makeTitleDateKey(item.title, item.date))
  })

  return [...remoteNews, ...remainingFallback].slice(0, MAX_HOME_CARDS)
}

/**
 * ============================================================
 * COMPONENTE NOTÍCIAS (#noticias)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 *
 * Faixa editorial na Home conectada à tabela `news` do Supabase
 * (somente status = 'published', tipos external e internal)
 * com fallback local garantido.
 * ============================================================
 */
export default function News() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [initialState] = useState(() => {
    const cached = getCachedPublishedNews()
    return {
      items: cached !== null ? mergeHomeNews(cached) : FALLBACK_NEWS_DATA,
      loading: isSupabaseConfigured && cached === null,
    }
  })
  const [newsItems, setNewsItems] = useState(initialState.items)
  const [loadingRemote, setLoadingRemote] = useState(initialState.loading)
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
    if (!isSupabaseConfigured) return undefined

    let active = true

    fetchPublishedNews({ limit: 200 })
      .then((remoteNews) => {
        if (!active) return
        setNewsItems(mergeHomeNews(remoteNews))
      })
      .catch((err) => {
        console.warn('Não foi possível carregar notícias do Supabase, mantendo fallback local:', err)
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
          {loadingRemote
            ? Array.from({ length: MAX_HOME_CARDS }).map((_, idx) => (
                <div
                  key={idx}
                  className="cmn-news__card cmn-news__card--skeleton"
                  aria-hidden="true"
                >
                  <div className="cmn-news__skeleton-media" />
                  <div className="cmn-news__card-body">
                    <div className="cmn-news__skeleton-line cmn-news__skeleton-line--title" />
                    <div className="cmn-news__skeleton-line cmn-news__skeleton-line--short" />
                    <div className="cmn-news__skeleton-line cmn-news__skeleton-line--meta" />
                    <div className="cmn-news__skeleton-line cmn-news__skeleton-line--cta" />
                  </div>
                </div>
              ))
            : newsItems.map((news) => {
            const hasImage = Boolean(news.image) && !brokenImages[news.id]
            const isInternal = Boolean(news.isInternal && news.internalPath)

            const cardContent = (
              <>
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
                    {isInternal ? 'LER PUBLICAÇÃO' : 'LEIA A MATÉRIA'}
                    <ArrowRight className="cmn-news__card-link-icon" aria-hidden="true" />
                  </span>
                </div>
              </>
            )

            if (isInternal) {
              return (
                <Link
                  key={news.id}
                  to={news.internalPath}
                  className="cmn-news__card"
                  aria-label={`Ler publicação: ${news.title}`}
                  onMouseEnter={() => prefetchRoute('/noticias/:id')}
                  onFocus={() => prefetchRoute('/noticias/:id')}
                >
                  {cardContent}
                </Link>
              )
            }

            return (
              <a
                key={news.id}
                href={news.url}
                className="cmn-news__card"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ler matéria: ${news.title}`}
              >
                {cardContent}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
