import { supabase } from './supabase'

const MEDIA_BUCKET = 'site-media'
const TEAM_TABLE = 'team_members'

export const DEFAULT_TEAM_PHOTO_POSITION = '50% 15%'

const PUBLIC_TEAM_COLUMNS =
  'id, name, role, nucleus, display_order, photo_position, image_path, thumb_path, created_at'

const NUCLEUS_CONFIG = {
  diretor: {
    key: 'diretor',
    label: 'Núcleo Diretor',
    priority: 0,
  },
  gestor: {
    key: 'gestor',
    label: 'Núcleo Gestor',
    priority: 1,
  },
  operacional: {
    key: 'operacional',
    label: 'Núcleo Operacional',
    priority: 2,
  },
}

const LENGTH_OR_PERCENT_TOKEN = /^-?\d+(?:\.\d+)?(?:%|px)$/i
const HORIZONTAL_KEYWORDS = new Set(['left', 'center', 'right'])
const VERTICAL_KEYWORDS = new Set(['top', 'center', 'bottom'])
const ALL_POSITION_KEYWORDS = new Set(['left', 'center', 'right', 'top', 'bottom'])

function normalizeStoragePath(path) {
  if (typeof path !== 'string') return ''
  return path.trim().replace(/^\/+/, '')
}

function isLengthOrPercent(token) {
  return LENGTH_OR_PERCENT_TOKEN.test(token)
}

export function sanitizePhotoPosition(value) {
  if (typeof value !== 'string') return DEFAULT_TEAM_PHOTO_POSITION

  const normalized = value.trim().replace(/\s+/g, ' ')
  if (!normalized || normalized.length > 40) {
    return DEFAULT_TEAM_PHOTO_POSITION
  }

  const tokens = normalized.split(' ').map((token) => token.toLowerCase())

  if (tokens.length === 1) {
    const [single] = tokens
    if (ALL_POSITION_KEYWORDS.has(single) || isLengthOrPercent(single)) {
      return normalized
    }
    return DEFAULT_TEAM_PHOTO_POSITION
  }

  if (tokens.length === 2) {
    const [first, second] = tokens
    const firstIsHorizontal = HORIZONTAL_KEYWORDS.has(first) || isLengthOrPercent(first)
    const secondIsVertical = VERTICAL_KEYWORDS.has(second) || isLengthOrPercent(second)

    if (firstIsHorizontal && secondIsVertical) {
      return normalized
    }

    const firstIsVerticalKeyword = VERTICAL_KEYWORDS.has(first)
    const secondIsHorizontalKeyword = HORIZONTAL_KEYWORDS.has(second)

    if (firstIsVerticalKeyword && secondIsHorizontalKeyword) {
      return normalized
    }
  }

  return DEFAULT_TEAM_PHOTO_POSITION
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

export function getPublicTeamImageUrl(path) {
  const normalizedPath = normalizeStoragePath(path)
  if (!normalizedPath || !supabase) return null

  const { data } = supabase.storage
    .from(MEDIA_BUCKET)
    .getPublicUrl(normalizedPath)

  return data?.publicUrl || null
}

export function mapTeamMemberRow(row, resolveImageUrl = getPublicTeamImageUrl) {
  if (!row || row.id === null || row.id === undefined) return null

  const id = String(row.id).trim()
  const name = typeof row.name === 'string' ? row.name.trim() : ''
  const role = typeof row.role === 'string' ? row.role.trim() : ''
  const rawNucleus = typeof row.nucleus === 'string' ? row.nucleus.trim().toLowerCase() : ''
  const nucleusInfo = NUCLEUS_CONFIG[rawNucleus]

  if (!id || !name || !role || !nucleusInfo) return null

  const mainPhotoUrl = resolveImageUrl(row.image_path)
  const thumbPhotoUrl = resolveImageUrl(row.thumb_path)
  const primaryPhoto = mainPhotoUrl || thumbPhotoUrl || null
  const fallbackPhoto =
    mainPhotoUrl && thumbPhotoUrl && mainPhotoUrl !== thumbPhotoUrl
      ? thumbPhotoUrl
      : null

  return {
    id,
    name,
    role,
    nucleusKey: nucleusInfo.key,
    nucleo: nucleusInfo.label,
    nucleusPriority: nucleusInfo.priority,
    displayOrder: normalizeDisplayOrder(row.display_order),
    createdAt: typeof row.created_at === 'string' ? row.created_at : '',
    photo: primaryPhoto,
    fallbackPhoto,
    objectPosition: sanitizePhotoPosition(row.photo_position),
    fromSupabase: true,
  }
}

export function sortTeamMembers(members) {
  return [...members].sort((a, b) => {
    const priorityDiff = (a.nucleusPriority ?? 99) - (b.nucleusPriority ?? 99)
    if (priorityDiff !== 0) return priorityDiff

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
 * Busca integrantes ativos na tabela `team_members` do Supabase
 * (somente leitura pública via RLS com is_active = true).
 *
 * Retorna `{ status: 'unavailable', items: [] }` quando o cliente Supabase
 * não está configurado no ambiente, e `{ status: 'ok', items: [...] }`
 * quando a consulta é concluída com sucesso (mesmo se vazia).
 */
export async function fetchActiveTeamMembers({ limit = 100 } = {}) {
  if (!supabase) {
    return { status: 'unavailable', items: [] }
  }

  const { data, error } = await supabase
    .from(TEAM_TABLE)
    .select(PUBLIC_TEAM_COLUMNS)
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })
    .limit(limit)

  if (error) {
    throw error
  }

  const items = sortTeamMembers(
    (data || []).map((row) => mapTeamMemberRow(row)).filter(Boolean)
  )

  return { status: 'ok', items }
}
