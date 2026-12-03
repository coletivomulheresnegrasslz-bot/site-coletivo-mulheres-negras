import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  FileSearch,
  Globe,
  Newspaper,
  RefreshCw,
  Share2,
} from 'lucide-react'
import { prefetchRoute } from '../routeLoaders'
import { fetchPublishedInternalNewsById } from '../lib/newsPublicService'
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  NOINDEX_ROBOTS,
  SITE_NAME,
  applyPageSeo,
} from '../lib/seoConfig'
import Footer from '../components/Footer'
import './NoticiaDetalhe.css'

/**
 * Quebra texto puro em parágrafos seguros (sem interpretar HTML).
 * Parágrafos são separados por linhas em branco; quebras simples dentro do
 * mesmo parágrafo são preservadas como linhas separadas por <br />.
 */
function parsePlainTextParagraphs(text) {
  if (!text || typeof text !== 'string') return []
  return text
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n\s*\n+/)
    .map((block) =>
      block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    )
    .filter((lines) => lines.length > 0)
}

function estimateReadingMinutes(text) {
  if (!text || typeof text !== 'string') return 1
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

/**
 * Página Interna de Leitura: Publicação Própria (/noticias/:id)
 * Coletivo Mulheres Negras da Periferia - Casa das Pretas
 */
export default function NoticiaDetalhe() {
  const { id } = useParams()

  const [requestState, setRequestState] = useState({
    loadedKey: null,
    status: 'loading',
    item: null,
  })
  const [failedImageId, setFailedImageId] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [copiedLink, setCopiedLink] = useState(false)

  const currentKey = `${id || ''}:${retryCount}`
  const isLoading = requestState.loadedKey !== currentKey
  const status = isLoading ? 'loading' : requestState.status
  const article = isLoading ? null : requestState.item

  useEffect(() => {
    let active = true

    fetchPublishedInternalNewsById(id)
      .then((result) => {
        if (!active) return
        setRequestState({
          loadedKey: currentKey,
          status: result.status,
          item: result.item,
        })
      })
      .catch((err) => {
        console.warn('Não foi possível carregar a publicação do Supabase:', err)
        if (!active) return
        setRequestState({
          loadedKey: currentKey,
          status: 'unavailable',
          item: null,
        })
      })

    return () => {
      active = false
    }
  }, [id, currentKey])

  useEffect(() => {
    const canonicalPath = id ? `/noticias/${id}` : '/noticias'

    if (article?.title) {
      const rawSummary =
        article.subtitle ||
        (article.content || '').replace(/\s+/g, ' ').trim().slice(0, 155)
      const description =
        rawSummary ||
        `Publicação oficial do ${SITE_NAME} (Casa das Pretas), no Coroadinho, São Luís - MA.`

      applyPageSeo({
        title: `${article.title} • Na Mídia • ${SITE_NAME}`,
        description,
        canonicalPath,
        ogType: 'article',
        image: article.fullImage || article.image || DEFAULT_OG_IMAGE,
        imageAlt: article.imageAlt || DEFAULT_OG_IMAGE_ALT,
      })
    } else if (status === 'not_found') {
      applyPageSeo({
        title: `Publicação não encontrada • ${SITE_NAME}`,
        description: `A publicação solicitada não foi encontrada no portal oficial do ${SITE_NAME}.`,
        canonicalPath: '/noticias',
        robots: NOINDEX_ROBOTS,
      })
    } else {
      applyPageSeo({
        title: `Publicação • ${SITE_NAME}`,
        description: `Publicação oficial do ${SITE_NAME} (Casa das Pretas), no Coroadinho, São Luís - MA.`,
        canonicalPath,
        ogType: 'article',
      })
    }
  }, [article, status, id])

  const paragraphs = useMemo(
    () => parsePlainTextParagraphs(article?.content || ''),
    [article?.content]
  )

  const readingMinutes = useMemo(
    () => estimateReadingMinutes(article?.content || ''),
    [article?.content]
  )

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href)
        setCopiedLink(true)
        window.setTimeout(() => setCopiedLink(false), 2400)
      }
    } catch {
      // Silencioso caso o navegador restrinja a área de transferência
    }
  }

  const showCoverImage = Boolean(article?.fullImage) && failedImageId !== article?.id

  return (
    <div className="cmn-page-artigo">
      <div className="cmn-artigo__bg-accent" aria-hidden="true" />

      <main className="cmn-artigo__main">
        <div className="cmn-artigo__container">
          {/* Navegação superior de retorno */}
          <div className="cmn-artigo__topbar">
            <Link
              to="/noticias"
              className="cmn-artigo__back-link"
              onMouseEnter={() => prefetchRoute('/noticias')}
              onFocus={() => prefetchRoute('/noticias')}
            >
              <ArrowLeft size={16} className="cmn-artigo__back-icon" aria-hidden="true" />
              <span>Voltar para notícias</span>
            </Link>
          </div>

          {status === 'loading' && (
            <div className="cmn-artigo__skeleton" role="status" aria-live="polite">
              <span className="cmn-artigo__sr-only">Carregando publicação...</span>
              <div className="cmn-artigo__sk-pill" />
              <div className="cmn-artigo__sk-title" />
              <div className="cmn-artigo__sk-title cmn-artigo__sk-title--short" />
              <div className="cmn-artigo__sk-meta" />
              <div className="cmn-artigo__sk-cover" />
              <div className="cmn-artigo__sk-line" />
              <div className="cmn-artigo__sk-line" />
              <div className="cmn-artigo__sk-line cmn-artigo__sk-line--short" />
            </div>
          )}

          {(status === 'not_found' || status === 'unavailable') && (
            <section
              className="cmn-artigo__empty"
              aria-label={
                status === 'unavailable'
                  ? 'Publicação temporariamente indisponível'
                  : 'Publicação não encontrada'
              }
            >
              <div className="cmn-artigo__empty-accent" aria-hidden="true" />
              <div className="cmn-artigo__empty-icon" aria-hidden="true">
                <FileSearch size={28} strokeWidth={1.8} />
              </div>

              <span className="cmn-artigo__empty-eyebrow">
                {status === 'unavailable' ? 'CONEXÃO INDISPONÍVEL' : 'CONTEÚDO NÃO ENCONTRADO'}
              </span>

              <h1 className="cmn-artigo__empty-title">
                {status === 'unavailable'
                  ? 'Não foi possível carregar esta publicação.'
                  : 'Publicação não encontrada.'}
              </h1>

              <p className="cmn-artigo__empty-desc">
                {status === 'unavailable'
                  ? 'O serviço de publicações está temporariamente indisponível. Tente novamente em instantes ou volte para a página de notícias.'
                  : 'Esta publicação pode ainda não ter sido publicada, foi removida ou o endereço informado não existe.'}
              </p>

              <div className="cmn-artigo__empty-actions">
                <Link
                  to="/noticias"
                  className="cmn-artigo__btn-primary"
                  onMouseEnter={() => prefetchRoute('/noticias')}
                  onFocus={() => prefetchRoute('/noticias')}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Voltar para notícias</span>
                </Link>

                {status === 'unavailable' && (
                  <button
                    type="button"
                    className="cmn-artigo__btn-secondary"
                    onClick={() => setRetryCount((prev) => prev + 1)}
                  >
                    <RefreshCw size={15} aria-hidden="true" />
                    <span>Tentar novamente</span>
                  </button>
                )}
              </div>
            </section>
          )}

          {status === 'ok' && article && (
            <article className="cmn-artigo__article">
              {/* Cabeçalho Editorial */}
              <header className="cmn-artigo__header">
                <div className="cmn-artigo__badges">
                  <span className="cmn-artigo__category">{article.category}</span>
                  <span className="cmn-artigo__origin-tag">
                    <span aria-hidden="true">〰</span>
                    <span>PUBLICAÇÃO DO COLETIVO</span>
                  </span>
                </div>

                <h1 className="cmn-artigo__title">{article.title}</h1>

                {article.subtitle && (
                  <p className="cmn-artigo__subtitle">{article.subtitle}</p>
                )}

                <div className="cmn-artigo__meta-bar">
                  <div className="cmn-artigo__meta-items">
                    {(article.dateLong || article.dateDisplay) && (
                      <span className="cmn-artigo__meta-item">
                        <Calendar size={15} className="cmn-artigo__meta-icon" aria-hidden="true" />
                        <time dateTime={article.date || undefined}>
                          {article.dateLong || article.dateDisplay}
                        </time>
                      </span>
                    )}

                    {article.source && (
                      <span className="cmn-artigo__meta-item">
                        <Globe size={15} className="cmn-artigo__meta-icon" aria-hidden="true" />
                        <span>{article.source}</span>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="cmn-artigo__share-btn"
                    onClick={handleCopyLink}
                    aria-label="Copiar link desta publicação"
                  >
                    {copiedLink ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Link copiado</span>
                      </>
                    ) : (
                      <>
                        <Share2 size={14} aria-hidden="true" />
                        <span>Copiar link</span>
                      </>
                    )}
                  </button>
                </div>
              </header>

              {/* Capa Principal ou Capa Editorial Coerente */}
              <figure className="cmn-artigo__figure">
                {showCoverImage ? (
                  <img
                    src={article.fullImage}
                    alt={article.imageAlt}
                    className="cmn-artigo__cover-img"
                    decoding="async"
                    onError={() => setFailedImageId(article.id)}
                  />
                ) : (
                  <div className="cmn-artigo__cover-placeholder" aria-hidden="true">
                    <div className="cmn-artigo__cover-ornament">
                      <Newspaper size={36} strokeWidth={1.6} />
                    </div>
                    <span className="cmn-artigo__cover-label">
                      COLETIVO MULHERES NEGRAS DA PERIFERIA
                    </span>
                    <span className="cmn-artigo__cover-sublabel">
                      CASA DAS PRETAS • {article.category.toUpperCase()}
                    </span>
                  </div>
                )}
              </figure>

              {/* Corpo Textual Seguro (Texto Puro sem HTML Arbitrário) */}
              <section className="cmn-artigo__sheet" aria-label="Texto da publicação">
                <div className="cmn-artigo__sheet-header">
                  <div className="cmn-artigo__sheet-meta">
                    {(article.dateLong || article.dateDisplay) && (
                      <span className="cmn-artigo__sheet-item">
                        <Calendar size={14} className="cmn-artigo__meta-icon" aria-hidden="true" />
                        <span>
                          Publicado em{' '}
                          <time dateTime={article.date || undefined}>
                            {article.dateLong || article.dateDisplay}
                          </time>
                        </span>
                      </span>
                    )}

                    {article.source && (
                      <span className="cmn-artigo__sheet-item">
                        <Globe size={14} className="cmn-artigo__meta-icon" aria-hidden="true" />
                        <span>Por {article.source}</span>
                      </span>
                    )}
                  </div>

                  <span className="cmn-artigo__reading-pill">
                    <Clock size={13} aria-hidden="true" />
                    <span>{readingMinutes} min de leitura</span>
                  </span>
                </div>

                <div className="cmn-artigo__content">
                  {paragraphs.length > 0 ? (
                    paragraphs.map((lines, paragraphIndex) => (
                      <p key={paragraphIndex} className="cmn-artigo__paragraph">
                        {lines.map((line, lineIndex) => (
                          <Fragment key={lineIndex}>
                            {lineIndex > 0 && <br />}
                            {line}
                          </Fragment>
                        ))}
                      </p>
                    ))
                  ) : (
                    <p className="cmn-artigo__paragraph cmn-artigo__paragraph--muted">
                      Esta publicação ainda não possui texto completo disponível.
                    </p>
                  )}
                </div>
              </section>

              {/* Rodapé da Publicação */}
              <footer className="cmn-artigo__footer">
                <div className="cmn-artigo__footer-brand">
                  <span className="cmn-artigo__footer-wave" aria-hidden="true">〰</span>
                  <span>Coletivo Mulheres Negras da Periferia - Casa das Pretas</span>
                </div>

                <Link
                  to="/noticias"
                  className="cmn-artigo__btn-primary"
                  onMouseEnter={() => prefetchRoute('/noticias')}
                  onFocus={() => prefetchRoute('/noticias')}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Voltar para notícias</span>
                </Link>
              </footer>
            </article>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
