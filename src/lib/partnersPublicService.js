import { supabase } from './supabase'

const MEDIA_BUCKET = 'site-media'
const PARTNERS_TABLE = 'partners'

export const DEFAULT_PARTNER_LOGO_HEIGHT = 54
const MIN_PARTNER_LOGO_HEIGHT = 28
const MAX_PARTNER_LOGO_HEIGHT = 136

const PUBLIC_PARTNERS_COLUMNS =
  'id, name, label, website_url, image_path, logo_height, display_order, created_at'

function normalizeStoragePath(path) {
  if (typeof path !== 'string') return ''
  return path.trim().replace(/^\/+/, '')
}

export function normalizePartnerName(value) {
  if (typeof value !== 'string') return ''
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

export function sanitizePartnerWebsiteUrl(url) {
  if (typeof url !== 'string') return null
  const trimmed = url.trim()
  return /^https?:\/\/[^\s]+$/i.test(trimmed) ? trimmed : null
}

export function sanitizePartnerLogoHeight(value) {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value)
        : NaN

  if (!Number.isFinite(parsed)) {
    return DEFAULT_PARTNER_LOGO_HEIGHT
  }

  return Math.min(
    MAX_PARTNER_LOGO_HEIGHT,
    Math.max(MIN_PARTNER_LOGO_HEIGHT, Math.round(parsed))
  )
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

export function getPublicPartnerLogoUrl(path) {
  const normalizedPath = normalizeStoragePath(path)
  if (!normalizedPath || !supabase) return null

  const { data } = supabase.storage
    .from(MEDIA_BUCKET)
    .getPublicUrl(normalizedPath)

  return data?.publicUrl || null
}

export function mapPartnerRow(row, resolveLogoUrl = getPublicPartnerLogoUrl) {
  if (!row || row.id === null || row.id === undefined) return null

  const id = String(row.id).trim()
  const name = typeof row.name === 'string' ? row.name.trim() : ''
  const logo = resolveLogoUrl(row.image_path)

  if (!id || !name || !logo) return null

  const rawLabel = typeof row.label === 'string' ? row.label.trim() : ''

  return {
    id,
    name,
    label: rawLabel || name,
    logo,
    height: sanitizePartnerLogoHeight(row.logo_height),
    websiteUrl: sanitizePartnerWebsiteUrl(row.website_url),
    displayOrder: normalizeDisplayOrder(row.display_order),
    createdAt: typeof row.created_at === 'string' ? row.created_at : '',
    fromSupabase: true,
  }
}

export function sortPartners(partners) {
  return [...partners].sort((a, b) => {
    const orderDiff = (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    if (orderDiff !== 0) return orderDiff

    const createdDiff = compareCreatedAt(a.createdAt, b.createdAt)
    if (createdDiff !== 0) return createdDiff

    return (a.name || '').localeCompare(b.name || '', 'pt-BR', {
      sensitivity: 'base',
    })
  })
}

/**
 * Combina os parceiros locais (sempre preservados na ordem original)
 * com os novos parceiros ativos vindos do Supabase, evitando duplicidade
 * por comparação normalizada de nome e rótulo.
 */
export function mergePartnersWithLocal(localPartners, remotePartners) {
  const safeLocal = Array.isArray(localPartners) ? localPartners : []
  const safeRemote = Array.isArray(remotePartners) ? remotePartners : []

  if (!safeRemote.length) return safeLocal

  const seenNames = new Set()

  for (const partner of safeLocal) {
    const normName = normalizePartnerName(partner?.name)
    const normLabel = normalizePartnerName(partner?.label)
    if (normName) seenNames.add(normName)
    if (normLabel) seenNames.add(normLabel)
  }

  const uniqueRemote = []

  for (const partner of safeRemote) {
    const normName = normalizePartnerName(partner?.name)
    const normLabel = normalizePartnerName(partner?.label)

    if (!normName) continue
    if (seenNames.has(normName) || (normLabel && seenNames.has(normLabel))) {
      continue
    }

    seenNames.add(normName)
    if (normLabel) seenNames.add(normLabel)
    uniqueRemote.push(partner)
  }

  return [...safeLocal, ...uniqueRemote]
}

/**
 * Busca novos apoiadores e parceiros ativos na tabela `public.partners` do Supabase
 * (somente leitura pública via RLS com is_active = true).
 */
export async function fetchActivePartners({ limit = 100 } = {}) {
  if (!supabase) {
    return { status: 'unavailable', items: [] }
  }

  const { data, error } = await supabase
    .from(PARTNERS_TABLE)
    .select(PUBLIC_PARTNERS_COLUMNS)
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })
    .limit(limit)

  if (error) {
    throw error
  }

  const items = sortPartners(
    (data || []).map((row) => mapPartnerRow(row)).filter(Boolean)
  )

  return { status: 'ok', items }
}
