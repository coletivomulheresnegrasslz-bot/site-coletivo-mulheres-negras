export const SITE_NAME = 'Coletivo Mulheres Negras da Periferia'

const RAW_SITE_URL =
  import.meta.env.VITE_SITE_URL ||
  'https://site-coletivo-mulheres-negras.vercel.app'

export const SITE_URL = RAW_SITE_URL.trim().replace(/\/+$/, '')

export const DEFAULT_DESCRIPTION =
  'Site oficial do Coletivo Mulheres Negras da Periferia (Casa das Pretas), no Coroadinho, São Luís - MA. Cultura, educação, autonomia e soberania alimentar.'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const DEFAULT_OG_IMAGE_ALT =
  'Integrantes do Coletivo Mulheres Negras da Periferia reunidas na Casa das Pretas, no Coroadinho, São Luís - MA'

export const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

export const NOINDEX_ROBOTS = 'noindex, follow'

export const ROUTE_SEO_MAP = {
  '/': {
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
  },
  '/nosso-proposito': {
    title: `Nosso Propósito • ${SITE_NAME}`,
    description:
      'Conheça a história, a Casa das Pretas, a equipe, a missão, a visão e os valores do Coletivo Mulheres Negras da Periferia no Coroadinho, São Luís - MA.',
  },
  '/impacto-reconhecimentos': {
    title: `Impacto e Reconhecimentos • ${SITE_NAME}`,
    description:
      'Resultados de atendimentos, marcos, publicações, prêmios e certificados oficiais do Coletivo Mulheres Negras da Periferia no Maranhão.',
  },
  '/noticias': {
    title: `Na Mídia • ${SITE_NAME}`,
    description:
      'Reportagens, entrevistas, publicações próprias e clipping oficial do Coletivo Mulheres Negras da Periferia (Casa das Pretas) na imprensa.',
  },
  '/transparencia': {
    title: `Portal da Transparência • ${SITE_NAME}`,
    description:
      'Dados institucionais, estatuto social, governança e prestação de contas da Associação Coletivo Mulheres Negras da Periferia.',
  },
  '/projetos/tambor-de-crioula': {
    title: `Tambor de Crioula Filhas de São Benedito • ${SITE_NAME}`,
    description:
      'Preservação e vivência do Tambor de Crioula como expressão de memória, identidade e ancestralidade afro-maranhense no Coletivo Mulheres Negras da Periferia.',
  },
  '/projetos/tambor-de-crioula-mirim': {
    title: `Tambor de Crioula Mirim Filhas de São Benedito • ${SITE_NAME}`,
    description:
      'Transmissão de saberes e tradições do Tambor de Crioula para crianças e adolescentes no Coroadinho pelo Coletivo Mulheres Negras da Periferia.',
  },
  '/projetos/lab-negras': {
    title: `Lab Negras • ${SITE_NAME}`,
    description:
      'Espaço de formação, pesquisa e troca de conhecimentos sobre gênero, raça, território, justiça climática e direitos no Coletivo Mulheres Negras da Periferia.',
  },
  '/projetos/cozinha-solidaria': {
    title: `Cozinha Solidária • ${SITE_NAME}`,
    description:
      'Ação de soberania alimentar e enfrentamento à insegurança alimentar promovida pelo Coletivo Mulheres Negras da Periferia no Coroadinho, São Luís - MA.',
  },
  '/projetos/inclusao-produtiva': {
    title: `Inclusão Produtiva • ${SITE_NAME}`,
    description:
      'Cursos, oficinas e capacitações de autonomia econômica e geração de renda para mulheres e jovens no Coletivo Mulheres Negras da Periferia.',
  },
  '/projetos/cine-coroadinho': {
    title: `Cine Coroadinho • ${SITE_NAME}`,
    description:
      'Cinema comunitário no Coroadinho promovido pelo Coletivo Mulheres Negras da Periferia para ampliar o acesso audiovisual e valorizar narrativas negras.',
  },
  '/projetos/pretoteca-anastacia': {
    title: `Pretoteca Anastácia • ${SITE_NAME}`,
    description:
      'Biblioteca comunitária de leitura, memória e letramento racial mantida pelo Coletivo Mulheres Negras da Periferia na Casa das Pretas.',
  },
  '/projetos/quintal-cultural': {
    title: `Quintal Cultural • ${SITE_NAME}`,
    description:
      'Espaço aberto de arte, cultura, formação, cidadania e encontros comunitários na Casa das Pretas, sede do Coletivo Mulheres Negras da Periferia.',
  },
  '/projetos/capoeira': {
    title: `Capoeira • ${SITE_NAME}`,
    description:
      'Aulas e vivências de capoeira como resistência, ancestralidade e formação comunitária no Coletivo Mulheres Negras da Periferia, em São Luís - MA.',
  },
}

export function normalizePathname(pathname) {
  if (!pathname || typeof pathname !== 'string') return '/'
  const cleaned = pathname.trim().replace(/\/+$/, '')
  return cleaned || '/'
}

export function buildCanonicalUrl(pathname) {
  const normalized = normalizePathname(pathname)
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`
}

function upsertMetaTag(attributeName, attributeValue, content) {
  if (typeof document === 'undefined' || !content) return

  let tag = document.head.querySelector(
    `meta[${attributeName}="${attributeValue}"]`
  )
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attributeName, attributeValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonicalLink(href) {
  if (typeof document === 'undefined' || !href) return

  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export function applyPageSeo({
  title = SITE_NAME,
  description = DEFAULT_DESCRIPTION,
  canonicalPath = '/',
  ogType = 'website',
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  robots = DEFAULT_ROBOTS,
} = {}) {
  if (typeof document === 'undefined') return

  const canonicalUrl = buildCanonicalUrl(canonicalPath)
  const resolvedImage =
    typeof image === 'string' && /^https?:\/\//i.test(image)
      ? image
      : DEFAULT_OG_IMAGE

  document.title = title

  upsertMetaTag('name', 'description', description)
  upsertMetaTag('name', 'robots', robots)
  upsertCanonicalLink(canonicalUrl)

  upsertMetaTag('property', 'og:type', ogType)
  upsertMetaTag('property', 'og:site_name', SITE_NAME)
  upsertMetaTag('property', 'og:title', title)
  upsertMetaTag('property', 'og:description', description)
  upsertMetaTag('property', 'og:url', canonicalUrl)
  upsertMetaTag('property', 'og:image', resolvedImage)
  upsertMetaTag('property', 'og:image:secure_url', resolvedImage)
  upsertMetaTag('property', 'og:image:alt', imageAlt)

  upsertMetaTag('name', 'twitter:title', title)
  upsertMetaTag('name', 'twitter:description', description)
  upsertMetaTag('name', 'twitter:image', resolvedImage)
  upsertMetaTag('name', 'twitter:image:alt', imageAlt)
}
