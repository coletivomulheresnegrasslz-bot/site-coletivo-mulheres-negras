import { prefetchPublishedNews } from './lib/newsPublicService'

// Mapeamento central de loaders dinâmicos para code splitting e prefetch sob demanda
export const routeLoaders = {
  '/nosso-proposito': () => import('./pages/NossoProposito'),
  '/impacto-reconhecimentos': () => import('./pages/ImpactoReconhecimentos'),
  '/noticias': () => import('./pages/Noticias'),
  '/noticias/:id': () => import('./pages/NoticiaDetalhe'),
  '/transparencia': () => import('./pages/Transparencia'),
  '/projetos/tambor-de-crioula': () => import('./pages/TamborDeCrioula'),
  '/projetos/tambor-de-crioula-mirim': () => import('./pages/TamborDeCrioulaMirim'),
  '/projetos/lab-negras': () => import('./pages/LabNegras'),
  '/projetos/cozinha-solidaria': () => import('./pages/CozinhaSolidaria'),
  '/projetos/inclusao-produtiva': () => import('./pages/InclusaoProdutiva'),
  '/projetos/cine-coroadinho': () => import('./pages/CineCoroadinho'),
  '/projetos/pretoteca-anastacia': () => import('./pages/PretotecaAnastacia'),
  '/projetos/quintal-cultural': () => import('./pages/QuintalCultural'),
  '/projetos/capoeira': () => import('./pages/Capoeira'),
}

const prefetchedRoutes = new Set()

/**
 * Pré-carrega o chunk de uma rota no hover/focus do link,
 * mantendo o F5 leve e tornando a navegação interna instantânea.
 */
export function prefetchRoute(path) {
  if (!path) return
  if (path === '/noticias') {
    prefetchPublishedNews()
  }
  if (prefetchedRoutes.has(path)) return
  const loader = routeLoaders[path]
  if (!loader) return
  prefetchedRoutes.add(path)
  loader().catch(() => {
    prefetchedRoutes.delete(path)
  })
}
