import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_DESCRIPTION,
  NOINDEX_ROBOTS,
  ROUTE_SEO_MAP,
  SITE_NAME,
  applyPageSeo,
  normalizePathname,
} from '../lib/seoConfig'

/**
 * Sincroniza title, meta description, canonical, Open Graph, Twitter Card
 * e diretiva robots a cada mudança de rota no React Router.
 */
export default function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalizedPath = normalizePathname(pathname)

    // Publicações próprias (/noticias/:id) aplicam seus metadados dinâmicos em NoticiaDetalhe.jsx
    if (normalizedPath.startsWith('/noticias/')) {
      applyPageSeo({
        title: `Publicação • ${SITE_NAME}`,
        description:
          'Publicação institucional do Coletivo Mulheres Negras da Periferia (Casa das Pretas), no Coroadinho, São Luís - MA.',
        canonicalPath: normalizedPath,
        ogType: 'article',
      })
      return
    }

    const matchedRoute = ROUTE_SEO_MAP[normalizedPath]

    if (matchedRoute) {
      applyPageSeo({
        title: matchedRoute.title,
        description: matchedRoute.description,
        canonicalPath: normalizedPath,
      })
      return
    }

    // Rotas desconhecidas caem no fallback da Home: marca noindex e aponta canonical para "/"
    // evitando duplicidade ou Soft 404 na indexação do Google.
    applyPageSeo({
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      canonicalPath: '/',
      robots: NOINDEX_ROBOTS,
    })
  }, [pathname])

  return null
}
