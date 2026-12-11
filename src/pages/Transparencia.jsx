import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  FileText,
  Download,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  RotateCcw,
} from 'lucide-react'
import Footer from '../components/Footer'
import {
  fetchPublishedTransparencyDocuments,
  getPublicTransparencyDownloadUrl,
  getPublicTransparencyViewUrl,
  groupTransparencyDocumentsByCategory,
} from '../lib/transparencyPublicService'
import './Transparencia.css'

/**
 * Página Institucional: Portal da Transparência (/transparencia)
 * Associação Coletivo Mulheres Negras da Periferia - Casa das Pretas
 */
export default function Transparencia() {
  const [documents, setDocuments] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')
  const [reloadCount, setReloadCount] = useState(0)
  const [signingKey, setSigningKey] = useState(null)
  const [actionError, setActionError] = useState('')
  const isMountedRef = useRef(true)

  useEffect(() => {
    document.title = 'Portal da Transparência • Coletivo Mulheres Negras da Periferia'
  }, [])

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  useEffect(() => {
    let active = true

    async function fetchDocuments() {
      try {
        const result = await fetchPublishedTransparencyDocuments()
        if (!active) return

        if (result.status === 'unavailable') {
          setDocuments([])
          setLoadStatus('unavailable')
          return
        }

        setDocuments(result.items)
        setLoadStatus('ready')
      } catch (error) {
        console.warn(
          'Não foi possível carregar os documentos públicos do Portal da Transparência:',
          error
        )
        if (!active) return
        setDocuments([])
        setLoadStatus('error')
      }
    }

    fetchDocuments()

    return () => {
      active = false
    }
  }, [reloadCount])

  const handleRetry = () => {
    setLoadStatus('loading')
    setActionError('')
    setReloadCount((current) => current + 1)
  }

  const categorizedDocuments = useMemo(
    () => groupTransparencyDocumentsByCategory(documents),
    [documents]
  )

  const handleViewDocument = async (doc) => {
    if (!doc?.filePath || signingKey) return

    setActionError('')
    setSigningKey(`${doc.id}:view`)

    const previewWindow = window.open('', '_blank')
    if (previewWindow) {
      previewWindow.opener = null
    }

    try {
      const { signedUrl } = await getPublicTransparencyViewUrl(doc.filePath)

      if (previewWindow && !previewWindow.closed) {
        previewWindow.location.replace(signedUrl)
      } else {
        window.open(signedUrl, '_blank', 'noopener,noreferrer')
      }
    } catch (error) {
      if (previewWindow && !previewWindow.closed) {
        previewWindow.close()
      }
      console.warn('Não foi possível abrir o documento em PDF:', error)
      if (isMountedRef.current) {
        setActionError(
          'Não foi possível abrir o documento no momento. Tente novamente em instantes.'
        )
      }
    } finally {
      if (isMountedRef.current) {
        setSigningKey(null)
      }
    }
  }

  const handleDownloadDocument = async (doc) => {
    if (!doc?.filePath || signingKey) return

    setActionError('')
    setSigningKey(`${doc.id}:download`)

    try {
      const { signedUrl } = await getPublicTransparencyDownloadUrl(
        doc.filePath,
        doc.fileName
      )

      const link = document.createElement('a')
      link.href = signedUrl
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      console.warn('Não foi possível baixar o documento em PDF:', error)
      if (isMountedRef.current) {
        setActionError(
          'Não foi possível iniciar o download do documento no momento. Tente novamente em instantes.'
        )
      }
    } finally {
      if (isMountedRef.current) {
        setSigningKey(null)
      }
    }
  }

  return (
    <div className="cmn-page-transparencia">
      {/* ============================================================
          1. BANNER INSTITUCIONAL - PORTAL DA TRANSPARÊNCIA
          ============================================================ */}
      <section className="cmn-transp-hero" aria-label="Apresentação do Portal da Transparência">
        <div className="cmn-transp-hero__bg-accent" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-transp-hero__content">
            <div className="cmn-transp-hero__eyebrow">
              <ShieldCheck size={15} className="cmn-transp-hero__eyebrow-icon" aria-hidden="true" />
              <span>PORTAL DA TRANSPARÊNCIA 〰</span>
            </div>

            <h1 className="cmn-transp-hero__title">
              Clareza, ética e<br />
              <span className="cmn-transp-hero__title-highlight">prestação de contas.</span>
            </h1>

            <p className="cmn-transp-hero__desc">
              Compromisso público da Associação Coletivo Mulheres Negras da Periferia com a
              transparência ativa, a governança democrática e a integridade na gestão de recursos
              públicos e privados, em conformidade com o Estatuto Social (Art. 41º), a Lei nº
              13.019/2014 (MROSC) e a Lei nº 9.790/1999.
            </p>

            {/* Meta Verificável de Registro */}
            <div className="cmn-transp-hero__meta">
              <span className="cmn-transp-hero__meta-pill">CNPJ 53.575.281/0001-77</span>
              <span className="cmn-transp-hero__meta-dot" aria-hidden="true">•</span>
              <span>REGISTRO Nº 3.844 - 2º RTD/RCPJ SÃO LUÍS/MA</span>
              <span className="cmn-transp-hero__meta-dot" aria-hidden="true">•</span>
              <span>ESTATUTO ATUALIZADO EM ABRIL/2026</span>
            </div>

            <div className="cmn-transp-hero__graphic" aria-hidden="true">
              <span className="cmn-transp-hero__graphic-dot" />
              <span className="cmn-transp-hero__graphic-line" />
              <span className="cmn-transp-hero__graphic-dot cmn-transp-hero__graphic-dot--orange" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. DOCUMENTOS INSTITUCIONAIS
          ============================================================ */}
      <section className="cmn-transp-docs" aria-labelledby="transp-docs-heading">
        <div className="cmn-institutional-container">
          <div className="cmn-transp-header-block">
            <span className="cmn-transp-section-badge">CONSULTA PÚBLICA</span>
            <h2 id="transp-docs-heading" className="cmn-transp-section-title">
              Documentos institucionais
            </h2>
            <p className="cmn-transp-section-subtitle">
              Espaço dedicado à consulta pública dos documentos oficiais da Associação, organizados
              por categoria.
            </p>
          </div>

          {loadStatus === 'error' && (
            <div className="cmn-transp-feedback" role="alert">
              <p className="cmn-transp-feedback__text">
                Não foi possível carregar os documentos no momento. Verifique sua conexão e tente
                novamente.
              </p>
              <button
                type="button"
                className="cmn-transp-feedback__btn"
                onClick={handleRetry}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Tentar novamente</span>
              </button>
            </div>
          )}

          {loadStatus === 'unavailable' && (
            <div className="cmn-transp-feedback" role="status">
              <p className="cmn-transp-feedback__text">
                A consulta de documentos públicos está temporariamente indisponível no momento.
              </p>
            </div>
          )}

          {actionError && (
            <div className="cmn-transp-feedback" role="alert">
              <p className="cmn-transp-feedback__text">{actionError}</p>
              <button
                type="button"
                className="cmn-transp-feedback__btn"
                onClick={() => setActionError('')}
              >
                <span>Fechar</span>
              </button>
            </div>
          )}

          <div
            className="cmn-transp-categories"
            aria-busy={loadStatus === 'loading'}
          >
            {categorizedDocuments.map((category) => (
              <section
                key={category.id}
                className="cmn-transp-category"
                aria-labelledby={`cat-heading-${category.id}`}
              >
                <div className="cmn-transp-category__header">
                  <span className="cmn-transp-category__num" aria-hidden="true">
                    {category.number}
                  </span>
                  <h3 id={`cat-heading-${category.id}`} className="cmn-transp-category__title">
                    {category.title}
                  </h3>
                </div>

                <div className="cmn-transp-category__body">
                  {loadStatus === 'loading' ? (
                    <p className="cmn-transp-category__loading" role="status">
                      Carregando documentos...
                    </p>
                  ) : loadStatus === 'error' || loadStatus === 'unavailable' ? (
                    <p className="cmn-transp-category__empty">
                      Consulta temporariamente indisponível.
                    </p>
                  ) : category.documents.length > 0 ? (
                    <ul className="cmn-transp-doc-list">
                      {category.documents.map((doc) => {
                        const isViewing = signingKey === `${doc.id}:view`
                        const isDownloading = signingKey === `${doc.id}:download`
                        const isBusy = Boolean(signingKey)
                        const metaText = [
                          doc.referencePeriod,
                          'PDF',
                          doc.fileSizeLabel,
                        ]
                          .filter(Boolean)
                          .join(' • ')

                        return (
                          <li key={doc.id} className="cmn-transp-doc-item">
                            <div className="cmn-transp-doc-item__info">
                              <FileText
                                size={17}
                                className="cmn-transp-doc-item__icon"
                                aria-hidden="true"
                              />
                              <div className="cmn-transp-doc-item__text">
                                <span className="cmn-transp-doc-item__title">{doc.title}</span>
                                {doc.description && (
                                  <p className="cmn-transp-doc-item__desc">{doc.description}</p>
                                )}
                                {metaText && (
                                  <span className="cmn-transp-doc-item__meta">{metaText}</span>
                                )}
                              </div>
                            </div>

                            <div className="cmn-transp-doc-item__actions">
                              <button
                                type="button"
                                className="cmn-transp-doc-action"
                                onClick={() => handleViewDocument(doc)}
                                disabled={isBusy}
                                aria-label={`Visualizar ${doc.title}`}
                              >
                                <span>{isViewing ? 'Abrindo...' : 'Visualizar'}</span>
                                <ExternalLink size={14} aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                className="cmn-transp-doc-action cmn-transp-doc-action--download"
                                onClick={() => handleDownloadDocument(doc)}
                                disabled={isBusy}
                                aria-label={`Baixar ${doc.title}`}
                              >
                                <Download size={14} aria-hidden="true" />
                                <span>{isDownloading ? 'Preparando...' : 'Baixar'}</span>
                              </button>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="cmn-transp-category__empty">
                      Nenhum documento publicado nesta categoria no momento.
                    </p>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. CANAIS OFICIAIS DE TRANSPARÊNCIA
          ============================================================ */}
      <section
        id="contatos-transparencia"
        className="cmn-transp-canal"
        aria-labelledby="transp-canais-heading"
      >
        <div className="cmn-institutional-container">
          <div className="cmn-transp-canal__grid">
            <div className="cmn-transp-canal__intro">
              <span className="cmn-transp-section-badge">ATENDIMENTO INSTITUCIONAL</span>
              <h2 id="transp-canais-heading" className="cmn-transp-section-title">
                Canais oficiais de transparência
              </h2>
              <p className="cmn-transp-canal__desc">
                Para dúvidas, esclarecimentos institucionais ou contato direto com a gestão da
                Associação, utilize os canais oficiais do Coletivo.
              </p>

              <div className="cmn-transp-canal__nav">
                <Link to="/nosso-proposito" className="cmn-transp-canal__nav-link">
                  <span>Conheça nossa história</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/impacto-reconhecimentos" className="cmn-transp-canal__nav-link">
                  <span>Ver impacto e reconhecimentos</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="cmn-transp-canal__list" aria-label="Lista de canais oficiais">
              <a
                href="mailto:coletivomulheresnegras10@gmail.com?subject=Portal%20da%20Transpar%C3%AAncia%20-%20Contato%20Institucional"
                className="cmn-transp-canal__item"
              >
                <Mail size={17} className="cmn-transp-canal__icon" aria-hidden="true" />
                <div>
                  <strong>E-mail Institucional</strong>
                  <span>coletivomulheresnegras10@gmail.com</span>
                </div>
              </a>

              <a
                href="https://wa.me/5598970068832"
                target="_blank"
                rel="noopener noreferrer"
                className="cmn-transp-canal__item"
              >
                <Phone size={17} className="cmn-transp-canal__icon" aria-hidden="true" />
                <div>
                  <strong>WhatsApp da Gestão</strong>
                  <span>+55 (98) 97006-8832</span>
                </div>
              </a>

              <div className="cmn-transp-canal__item cmn-transp-canal__item--static">
                <MapPin size={17} className="cmn-transp-canal__icon" aria-hidden="true" />
                <div>
                  <strong>Sede - Casa das Pretas</strong>
                  <span>Av. José Sarney, nº 1, Bom Jesus, São Luís - MA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
