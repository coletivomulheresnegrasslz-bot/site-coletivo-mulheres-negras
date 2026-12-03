import { supabase } from './supabase'

const MEDIA_BUCKET = 'site-media'
const NEWS_CACHE_KEY = 'cmn:published-news:v1'
const NEWS_CACHE_TTL_MS = 10 * 60 * 1000

let memoryNewsCache = null
const inflightListRequests = new Map()

const MONTHS_SHORT_PT = [
  'JAN',
  'FEV',
  'MAR',
  'ABR',
  'MAI',
  'JUN',
  'JUL',
  'AGO',
  'SET',
  'OUT',
  'NOV',
  'DEZ',
]

const MONTHS_LONG_PT = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]

const PUBLIC_NEWS_LIST_COLUMNS =
  'id, title, source, category, url, published_on, image_path, thumb_path, publication_type, subtitle, created_at, updated_at'

const PUBLIC_NEWS_DETAIL_COLUMNS =
  'id, title, source, category, url, published_on, image_path, thumb_path, publication_type, subtitle, content, created_at, updated_at'

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function formatNewsDatePt(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return ''
  const parts = isoDate.slice(0, 10).split('-')
  if (parts.length !== 3) return isoDate
  const [year, month, day] = parts
  const monthLabel = MONTHS_SHORT_PT[Number(month) - 1]
  if (!monthLabel) return isoDate
  return `${day.padStart(2, '0')} ${monthLabel} ${year}`
}

export function formatNewsDateLongPt(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return ''
  const parts = isoDate.slice(0, 10).split('-')
  if (parts.length !== 3) return isoDate
  const [year, month, day] = parts
  const monthLabel = MONTHS_LONG_PT[Number(month) - 1]
  if (!monthLabel) return isoDate
  return `${Number(day)} de ${monthLabel} de ${year}`
}

export function normalizePublicationType(rawType) {
  return rawType === 'internal' ? 'internal' : 'external'
}

export function isValidNewsId(id) {
  return typeof id === 'string' && UUID_REGEX.test(id.trim())
}

export function sanitizeExternalUrl(url) {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()
  return /^https?:\/\/[^\s]+$/i.test(trimmed) ? trimmed : null
}

export function normalizeNewsUrl(url) {
  if (!url || typeof url !== 'string') return ''
  return url.trim().toLowerCase().replace(/\/+$/, '')
}

export function getPublicNewsImageUrl(path) {
  if (!path || !supabase) return null
  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
  return data?.publicUrl || null
}

function mapNewsRow(row) {
  if (!row || !row.id || !row.title) return null

  const publicationType = normalizePublicationType(row.publication_type)
  const isInternal = publicationType === 'internal'

  let safeUrl = null
  if (!isInternal) {
    safeUrl = sanitizeExternalUrl(row.url)
    if (!safeUrl) return null
  }

  const dateIso = typeof row.published_on === 'string' ? row.published_on.slice(0, 10) : ''
  const imageUrl = getPublicNewsImageUrl(row.thumb_path || row.image_path)
  const fullImageUrl = getPublicNewsImageUrl(row.image_path || row.thumb_path)
  const subtitle =
    typeof row.subtitle === 'string' && row.subtitle.trim() ? row.subtitle.trim() : null
  const content = typeof row.content === 'string' ? row.content : ''

  return {
    id: row.id,
    title: row.title,
    subtitle,
    content,
    source: row.source || 'Coletivo Mulheres Negras da Periferia',
    category: row.category || 'Na Mídia',
    publicationType,
    isInternal,
    url: safeUrl,
    internalPath: isInternal ? `/noticias/${row.id}` : null,
    date: dateIso,
    year: dateIso.slice(0, 4),
    dateDisplay: formatNewsDatePt(dateIso),
    dateLong: formatNewsDateLongPt(dateIso),
    image: imageUrl,
    fullImage: fullImageUrl,
    imageAlt: `Imagem da matéria: ${row.title}`,
    fromSupabase: true,
  }
}

function isValidCachedItem(item) {
  return Boolean(
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    (item.isInternal || typeof item.url === 'string')
  )
}

function readCachedNewsFromStorage() {
  if (typeof window === 'undefined' || !window.localStorage) return null

  try {
    const raw = window.localStorage.getItem(NEWS_CACHE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      typeof parsed.timestamp !== 'number' ||
      !Array.isArray(parsed.items)
    ) {
      return null
    }

    if (Date.now() - parsed.timestamp > NEWS_CACHE_TTL_MS) {
      return null
    }

    const validItems = parsed.items.filter(isValidCachedItem)
    return {
      timestamp: parsed.timestamp,
      limit: typeof parsed.limit === 'number' ? parsed.limit : validItems.length,
      items: validItems,
    }
  } catch {
    return null
  }
}

function writeCachedNewsToStorage(entry) {
  if (typeof window === 'undefined' || !window.localStorage) return

  try {
    window.localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify(entry))
  } catch {
    // Ignora falhas de quota ou modo privado
  }
}

/**
 * Retorna a última listagem de notícias publicadas em cache (memória ou localStorage)
 * para exibição instantânea no F5, sem flash dos dados de fallback antigos.
 * Retorna `null` quando ainda não há cache válido.
 */
export function getCachedPublishedNews({ limit } = {}) {
  if (
    !memoryNewsCache ||
    Date.now() - memoryNewsCache.timestamp > NEWS_CACHE_TTL_MS
  ) {
    memoryNewsCache = readCachedNewsFromStorage()
  }

  if (!memoryNewsCache) return null

  return typeof limit === 'number'
    ? memoryNewsCache.items.slice(0, limit)
    : memoryNewsCache.items
}

/**
 * Busca notícias externas e publicações próprias publicadas na tabela `news`
 * do Supabase (somente leitura pública via RLS com status = 'published').
 */
export async function fetchPublishedNews({ limit = 100 } = {}) {
  if (!supabase) return []

  const normalizedLimit =
    typeof limit === 'number' && Number.isInteger(limit) && limit > 0
      ? limit
      : 100

  const inflightKey = String(normalizedLimit)
  if (inflightListRequests.has(inflightKey)) {
    return inflightListRequests.get(inflightKey)
  }

  const request = (async () => {
    const { data, error } = await supabase
      .from('news')
      .select(PUBLIC_NEWS_LIST_COLUMNS)
      .eq('status', 'published')
      .order('published_on', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(normalizedLimit)

    if (error) {
      throw error
    }

    const items = (data || []).map(mapNewsRow).filter(Boolean)

    if (normalizedLimit >= 100) {
      const cacheEntry = {
        timestamp: Date.now(),
        limit: normalizedLimit,
        items,
      }
      memoryNewsCache = cacheEntry
      writeCachedNewsToStorage(cacheEntry)
    }

    return items
  })()

  inflightListRequests.set(inflightKey, request)

  try {
    return await request
  } finally {
    inflightListRequests.delete(inflightKey)
  }
}

/**
 * Inicia antecipadamente o carregamento da listagem pública de notícias
 * para aquecer o cache antes da navegação para /noticias.
 */
export function prefetchPublishedNews({ limit = 200 } = {}) {
  if (!supabase) return
  fetchPublishedNews({ limit }).catch(() => { })
}

/**
 * Busca uma publicação própria específica pelo ID para a página interna /noticias/:id.
 * Aceita exclusivamente registros com status = 'published' e publication_type = 'internal'.
 */
export async function fetchPublishedInternalNewsById(id) {
  if (!supabase) {
    return { status: 'unavailable', item: null }
  }

  if (!isValidNewsId(id)) {
    return { status: 'not_found', item: null }
  }

  const { data, error } = await supabase
    .from('news')
    .select(PUBLIC_NEWS_DETAIL_COLUMNS)
    .eq('id', id.trim())
    .eq('status', 'published')
    .eq('publication_type', 'internal')
    .maybeSingle()

  if (error) {
    throw error
  }

  const mapped = mapNewsRow(data)
  if (!mapped) {
    return { status: 'not_found', item: null }
  }

  return { status: 'ok', item: mapped }
}
