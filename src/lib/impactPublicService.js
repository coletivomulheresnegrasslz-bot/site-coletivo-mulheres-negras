import { supabase } from './supabase'

const MEDIA_BUCKET = 'site-media'
const IMPACT_STATS_TABLE = 'impact_stats'
const IMPACT_MILESTONES_TABLE = 'impact_milestones'
const RECOGNITIONS_TABLE = 'recognitions'

const DEFAULT_FETCH_LIMIT = 100
const MIN_RECOGNITION_YEAR = 1900
const MAX_RECOGNITION_YEAR = 2100

const PUBLIC_IMPACT_STATS_COLUMNS =
  'id, axis, value, prefix, suffix, label, period, is_featured, display_order, created_at'

const PUBLIC_IMPACT_MILESTONES_COLUMNS =
  'id, tag, title, icon_key, action_url, action_label, download_path, period, display_order, created_at'

const PUBLIC_RECOGNITIONS_COLUMNS =
  'id, title, organization, year, recognition_type, certificate_date, detail, certificate_image_path, display_order, created_at'

function normalizeId(value) {
  if (value === null || value === undefined) return ''
  return String(value).trim()
}

function normalizeRequiredText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeOptionalText(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed ? trimmed : null
}

function normalizeAffix(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeIconKey(value) {
  if (typeof value !== 'string') return ''
  return value.trim().toLowerCase()
}

function normalizeStoragePath(path) {
  if (typeof path !== 'string') return ''
  return path.trim().replace(/^\/+/, '')
}

function normalizeLimit(limit, fallback = DEFAULT_FETCH_LIMIT) {
  if (typeof limit === 'number' && Number.isInteger(limit) && limit > 0) {
    return limit
  }
  return fallback
}

function normalizeDisplayOrder(value) {
  if (typeof value === 'number' && Number.isInteger(value) && value >= 0) {
    return value
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isInteger(parsed) && parsed >= 0) {
      return parsed
    }
  }

  return 0
}

function normalizeStatValue(value) {
  if (typeof value === 'boolean' || value === null || value === undefined) {
    return null
  }

  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value.trim())
        : NaN

  if (!Number.isFinite(parsed) || parsed < 0) {
    return null
  }

  return parsed
}

function normalizeRecognitionYear(value) {
  if (typeof value === 'boolean' || value === null || value === undefined) {
    return null
  }

  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value.trim())
        : NaN

  if (
    !Number.isInteger(parsed) ||
    parsed < MIN_RECOGNITION_YEAR ||
    parsed > MAX_RECOGNITION_YEAR
  ) {
    return null
  }

  return parsed
}

function compareCreatedAt(rawA, rawB) {
  const strA = typeof rawA === 'string' ? rawA : ''
  const strB = typeof rawB === 'string' ? rawB : ''
  const timeA = Date.parse(strA)
  const timeB = Date.parse(strB)

  if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
    return timeA - timeB
  }

  if (strA < strB) return -1
  if (strA > strB) return 1
  return 0
}

function sortByDisplayOrder(items, getLabel) {
  return [...items].sort((a, b) => {
    const orderDiff = (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    if (orderDiff !== 0) return orderDiff

    const createdDiff = compareCreatedAt(a.createdAt, b.createdAt)
    if (createdDiff !== 0) return createdDiff

    return (getLabel(a) || '').localeCompare(getLabel(b) || '', 'pt-BR', {
      sensitivity: 'base',
    })
  })
}

export function sanitizeExternalUrl(url) {
  if (typeof url !== 'string') return null

  const trimmed = url.trim()
  if (!trimmed || /\s/.test(trimmed)) return null

  try {
    const parsed = new URL(trimmed)
    if (
      (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
      !parsed.hostname
    ) {
      return null
    }

    return trimmed
  } catch {
    return null
  }
}

export function sanitizeDownloadPath(path) {
  if (typeof path !== 'string') return null

  const trimmed = path.trim()
  if (!trimmed) return null

  if (/^https?:\/\//i.test(trimmed)) {
    return sanitizeExternalUrl(trimmed)
  }

  if (
    /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ||
    trimmed.startsWith('//') ||
    trimmed.includes('..') ||
    trimmed.includes('\\')
  ) {
    return null
  }

  const normalized = trimmed.replace(/^\/+/, '')
  return normalized || null
}

function sanitizeCertificateImagePath(path) {
  if (typeof path !== 'string') return null

  const trimmed = path.trim()
  if (!trimmed) return null

  if (/^https?:\/\//i.test(trimmed)) {
    return sanitizeExternalUrl(trimmed)
  }

  if (
    /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ||
    trimmed.startsWith('//') ||
    trimmed.includes('..') ||
    trimmed.includes('\\')
  ) {
    return null
  }

  const normalized = normalizeStoragePath(trimmed)
  return normalized || null
}

export function getPublicRecognitionImageUrl(path) {
  const safePath = sanitizeCertificateImagePath(path)
  if (!safePath) return null

  if (/^https?:\/\//i.test(safePath)) {
    return safePath
  }

  if (!supabase) return null

  const { data } = supabase.storage
    .from(MEDIA_BUCKET)
    .getPublicUrl(safePath)

  return data?.publicUrl || null
}

export function mapImpactStatRow(row) {
  if (!row || typeof row !== 'object') return null

  const id = normalizeId(row.id)
  const axis = normalizeRequiredText(row.axis)
  const label = normalizeRequiredText(row.label)
  const value = normalizeStatValue(row.value)

  if (!id || !axis || !label || value === null) return null

  return {
    id,
    axis,
    value,
    prefix: normalizeAffix(row.prefix),
    suffix: normalizeAffix(row.suffix),
    label,
    period: normalizeOptionalText(row.period),
    featured: Boolean(row.is_featured),
    displayOrder: normalizeDisplayOrder(row.display_order),
    createdAt: typeof row.created_at === 'string' ? row.created_at : '',
    fromSupabase: true,
  }
}

export function mapImpactMilestoneRow(row) {
  if (!row || typeof row !== 'object') return null

  const id = normalizeId(row.id)
  const tag = normalizeRequiredText(row.tag)
  const title = normalizeRequiredText(row.title)

  if (!id || !tag || !title) return null

  return {
    id,
    tag,
    title,
    iconKey: normalizeIconKey(row.icon_key),
    actionUrl: sanitizeExternalUrl(row.action_url),
    actionLabel: normalizeOptionalText(row.action_label),
    downloadPath: sanitizeDownloadPath(row.download_path),
    period: normalizeOptionalText(row.period),
    displayOrder: normalizeDisplayOrder(row.display_order),
    createdAt: typeof row.created_at === 'string' ? row.created_at : '',
    fromSupabase: true,
  }
}

export function mapRecognitionRow(
  row,
  resolveImageUrl = getPublicRecognitionImageUrl
) {
  if (!row || typeof row !== 'object') return null

  const id = normalizeId(row.id)
  const title = normalizeRequiredText(row.title)
  const organization = normalizeRequiredText(row.organization)
  const detail = normalizeRequiredText(row.detail)
  const year = normalizeRecognitionYear(row.year)

  if (!id || !title || !organization || !detail || year === null) return null

  const certificateImagePath = sanitizeCertificateImagePath(
    row.certificate_image_path
  )
  const certificateImageUrl = certificateImagePath
    ? resolveImageUrl(certificateImagePath)
    : null

  return {
    id,
    title,
    organization,
    year,
    recognitionType: normalizeOptionalText(row.recognition_type),
    certificateDate: normalizeOptionalText(row.certificate_date),
    detail,
    certificateImagePath,
    certificateImageUrl,
    displayOrder: normalizeDisplayOrder(row.display_order),
    createdAt: typeof row.created_at === 'string' ? row.created_at : '',
    fromSupabase: true,
  }
}

export function sortImpactStats(stats) {
  return sortByDisplayOrder(stats, (item) => item.axis)
}

export function sortImpactMilestones(milestones) {
  return sortByDisplayOrder(milestones, (item) => item.title)
}

export function sortRecognitions(recognitions) {
  return sortByDisplayOrder(recognitions, (item) => item.title)
}

/**
 * Busca indicadores ativos na tabela `public.impact_stats` do Supabase
 * (somente leitura pública via RLS com is_active = true).
 */
export async function fetchActiveImpactStats({ limit = DEFAULT_FETCH_LIMIT } = {}) {
  if (!supabase) {
    return { status: 'unavailable', items: [] }
  }

  const { data, error } = await supabase
    .from(IMPACT_STATS_TABLE)
    .select(PUBLIC_IMPACT_STATS_COLUMNS)
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })
    .limit(normalizeLimit(limit))

  if (error) {
    throw error
  }

  const items = sortImpactStats(
    (data || []).map((row) => mapImpactStatRow(row)).filter(Boolean)
  )

  return { status: 'ok', items }
}

/**
 * Busca marcos e lançamentos ativos na tabela `public.impact_milestones` do Supabase
 * (somente leitura pública via RLS com is_active = true).
 */
export async function fetchActiveImpactMilestones({
  limit = DEFAULT_FETCH_LIMIT,
} = {}) {
  if (!supabase) {
    return { status: 'unavailable', items: [] }
  }

  const { data, error } = await supabase
    .from(IMPACT_MILESTONES_TABLE)
    .select(PUBLIC_IMPACT_MILESTONES_COLUMNS)
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })
    .limit(normalizeLimit(limit))

  if (error) {
    throw error
  }

  const items = sortImpactMilestones(
    (data || []).map((row) => mapImpactMilestoneRow(row)).filter(Boolean)
  )

  return { status: 'ok', items }
}

/**
 * Busca premiações e reconhecimentos ativos na tabela `public.recognitions` do Supabase
 * (somente leitura pública via RLS com is_active = true).
 */
export async function fetchActiveRecognitions({
  limit = DEFAULT_FETCH_LIMIT,
} = {}) {
  if (!supabase) {
    return { status: 'unavailable', items: [] }
  }

  const { data, error } = await supabase
    .from(RECOGNITIONS_TABLE)
    .select(PUBLIC_RECOGNITIONS_COLUMNS)
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })
    .limit(normalizeLimit(limit))

  if (error) {
    throw error
  }

  const sorted = sortRecognitions(
    (data || []).map((row) => mapRecognitionRow(row)).filter(Boolean)
  )

  const items = sorted.map((item, index) => ({
    ...item,
    num: String(index + 1).padStart(2, '0'),
  }))

  return { status: 'ok', items }
}

function toSectionResult(settled) {
  if (settled.status === 'fulfilled') {
    return {
      status: settled.value.status,
      items: settled.value.items,
      error: null,
    }
  }

  return {
    status: 'error',
    items: [],
    error: settled.reason,
  }
}

/**
 * Executa em paralelo e de forma isolada (Promise.allSettled) as consultas
 * públicas de indicadores, marcos e reconhecimentos da página Impacto e Reconhecimentos.
 *
 * Cada seção retorna seu próprio envelope (`status`, `items`, `error`), permitindo
 * que a página preserve o fallback local apenas do bloco que falhar.
 */
export async function fetchPublicImpactData({
  statsLimit = DEFAULT_FETCH_LIMIT,
  milestonesLimit = DEFAULT_FETCH_LIMIT,
  recognitionsLimit = DEFAULT_FETCH_LIMIT,
} = {}) {
  if (!supabase) {
    return {
      status: 'unavailable',
      stats: { status: 'unavailable', items: [], error: null },
      milestones: { status: 'unavailable', items: [], error: null },
      recognitions: { status: 'unavailable', items: [], error: null },
    }
  }

  const [statsSettled, milestonesSettled, recognitionsSettled] =
    await Promise.allSettled([
      fetchActiveImpactStats({ limit: statsLimit }),
      fetchActiveImpactMilestones({ limit: milestonesLimit }),
      fetchActiveRecognitions({ limit: recognitionsLimit }),
    ])

  const stats = toSectionResult(statsSettled)
  const milestones = toSectionResult(milestonesSettled)
  const recognitions = toSectionResult(recognitionsSettled)

  const statuses = [stats.status, milestones.status, recognitions.status]

  let status = 'ok'
  if (statuses.every((entry) => entry === 'unavailable')) {
    status = 'unavailable'
  } else if (statuses.every((entry) => entry === 'error')) {
    status = 'error'
  } else if (statuses.some((entry) => entry !== 'ok')) {
    status = 'partial'
  }

  return {
    status,
    stats,
    milestones,
    recognitions,
  }
}
