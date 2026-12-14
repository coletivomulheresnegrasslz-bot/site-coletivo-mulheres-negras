import { supabase } from './supabase'

const TRANSPARENCY_TABLE = 'transparency_documents'
export const TRANSPARENCY_STORAGE_BUCKET = 'transparency-docs'
export const DEFAULT_SIGNED_URL_TTL_SECONDS = 300

const DEFAULT_FETCH_LIMIT = 200

const PUBLIC_TRANSPARENCY_COLUMNS =
  'id, title, category, description, reference_period, file_path, file_name, file_size_bytes, display_order, created_at'

export const TRANSPARENCY_CATEGORIES = [
  {
    id: 'estatuto-social',
    number: '01',
    title: 'Estatuto Social',
  },
  {
    id: 'atas',
    number: '02',
    title: 'Atas',
  },
  {
    id: 'relatorios',
    number: '03',
    title: 'Relatórios',
  },
  {
    id: 'balancos-demonstrativos',
    number: '04',
    title: 'Balanços e demonstrativos contábeis',
  },
  {
    id: 'publicacoes-e-editais',
    number: '05',
    title: 'Publicações e editais',
  },
]

const ALLOWED_CATEGORY_IDS = new Set(
  TRANSPARENCY_CATEGORIES.map((category) => category.id)
)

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
  return trimmed || null
}

function normalizeCategory(value) {
  if (typeof value !== 'string') return ''
  const normalized = value.trim().toLowerCase()
  return ALLOWED_CATEGORY_IDS.has(normalized) ? normalized : ''
}

function normalizeStoragePath(path) {
  if (typeof path !== 'string') return ''

  const trimmed = path.trim()
  if (
    !trimmed ||
    /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ||
    trimmed.startsWith('//') ||
    trimmed.includes('..') ||
    trimmed.includes('\\')
  ) {
    return ''
  }

  return trimmed.replace(/^\/+/, '')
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

function normalizeLimit(limit, fallback = DEFAULT_FETCH_LIMIT) {
  if (typeof limit === 'number' && Number.isInteger(limit) && limit > 0) {
    return limit
  }
  return fallback
}

function normalizeFileSizeBytes(value) {
  if (typeof value === 'boolean' || value === null || value === undefined) {
    return null
  }

  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value.trim())
        : NaN

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null
  }

  return Math.round(parsed)
}

export function formatTransparencyFileSize(bytes) {
  const safeBytes = normalizeFileSizeBytes(bytes)
  if (!safeBytes) return null

  if (safeBytes < 1024) {
    return `${safeBytes} B`
  }

  const kb = safeBytes / 1024
  if (kb < 1024) {
    return `${kb.toFixed(kb < 10 ? 1 : 0).replace('.', ',')} KB`
  }

  const mb = kb / 1024
  return `${mb.toFixed(mb < 10 ? 2 : 1).replace('.', ',')} MB`
}

export function normalizeDownloadFileName(
  rawName,
  fallbackName = 'documento.pdf'
) {
  const cleanSource = (typeof rawName === 'string' ? rawName : '')
    .replace(/[/\\]/g, ' ')
    .trim()

  let sanitized = ''
  for (let i = 0; i < cleanSource.length; i += 1) {
    const code = cleanSource.charCodeAt(i)
    if (code >= 32 && code !== 127) {
      sanitized += cleanSource[i]
    }
  }

  sanitized = sanitized.replace(/\s+/g, ' ').trim()
  if (!sanitized) return fallbackName

  const baseWithoutExt = sanitized.replace(/\.pdf$/i, '').trim()
  if (!baseWithoutExt) return fallbackName

  const truncatedBase = baseWithoutExt.slice(0, 196).trim()
  const finalName = `${truncatedBase}.pdf`

  return finalName.length >= 5 ? finalName : fallbackName
}

function sanitizeSignedUrl(url) {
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

export function sortTransparencyDocuments(documents) {
  const safeList = Array.isArray(documents) ? documents : []

  return [...safeList].sort((a, b) => {
    const orderDiff = (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    if (orderDiff !== 0) return orderDiff

    const createdDiff = compareCreatedAt(a.createdAt, b.createdAt)
    if (createdDiff !== 0) return createdDiff

    return (a.title || '').localeCompare(b.title || '', 'pt-BR', {
      sensitivity: 'base',
    })
  })
}

export function mapTransparencyDocumentRow(row) {
  if (!row || typeof row !== 'object') return null

  const id = normalizeId(row.id)
  const title = normalizeRequiredText(row.title)
  const category = normalizeCategory(row.category)
  const filePath = normalizeStoragePath(row.file_path)

  if (!id || !title || !category || !filePath) return null

  const fileSizeBytes = normalizeFileSizeBytes(row.file_size_bytes)
  const fileName = normalizeDownloadFileName(
    row.file_name || `${title}.pdf`,
    'documento.pdf'
  )

  return {
    id,
    title,
    category,
    description: normalizeOptionalText(row.description),
    referencePeriod: normalizeOptionalText(row.reference_period),
    filePath,
    fileName,
    fileSizeBytes,
    fileSizeLabel: formatTransparencyFileSize(fileSizeBytes),
    displayOrder: normalizeDisplayOrder(row.display_order),
    createdAt: typeof row.created_at === 'string' ? row.created_at : '',
    fromSupabase: true,
  }
}

export function groupTransparencyDocumentsByCategory(
  documents,
  { includeEmpty = true } = {}
) {
  const safeDocs = Array.isArray(documents) ? documents : []

  const grouped = TRANSPARENCY_CATEGORIES.map((category) => ({
    ...category,
    documents: sortTransparencyDocuments(
      safeDocs.filter((doc) => doc?.category === category.id)
    ),
  }))

  return includeEmpty
    ? grouped
    : grouped.filter((category) => category.documents.length > 0)
}

/**
 * Consulta documentos públicos publicados da tabela `public.transparency_documents`
 * (somente leitura pública via RLS com `is_published = true`).
 */
export async function fetchPublishedTransparencyDocuments({
  limit = DEFAULT_FETCH_LIMIT,
} = {}) {
  if (!supabase) {
    return { status: 'unavailable', items: [] }
  }

  const safeLimit = normalizeLimit(limit)

  const { data, error } = await supabase
    .from(TRANSPARENCY_TABLE)
    .select(PUBLIC_TRANSPARENCY_COLUMNS)
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })
    .limit(safeLimit)

  if (error) {
    throw error
  }

  const items = sortTransparencyDocuments(
    (data || []).map((row) => mapTransparencyDocumentRow(row)).filter(Boolean)
  )

  return { status: 'ok', items }
}

/**
 * Gera URL temporária assinada para um arquivo PDF do bucket privado `transparency-docs`.
 */
export async function createPublicTransparencySignedUrl(
  filePath,
  { expiresIn = DEFAULT_SIGNED_URL_TTL_SECONDS, download = false } = {}
) {
  if (!supabase) {
    throw new Error('Serviço de documentos indisponível no momento.')
  }

  const normalizedPath = normalizeStoragePath(filePath)
  if (!normalizedPath) {
    throw new Error('Caminho do arquivo PDF inválido.')
  }

  const ttl =
    Number.isInteger(expiresIn) && expiresIn > 0
      ? expiresIn
      : DEFAULT_SIGNED_URL_TTL_SECONDS

  const options = {}
  if (typeof download === 'string' && download.trim()) {
    options.download = normalizeDownloadFileName(download)
  } else if (download === true) {
    options.download = true
  }

  const { data, error } = await supabase.storage
    .from(TRANSPARENCY_STORAGE_BUCKET)
    .createSignedUrl(normalizedPath, ttl, options)

  if (error) {
    throw error
  }

  const signedUrl = sanitizeSignedUrl(data?.signedUrl)
  if (!signedUrl) {
    throw new Error(
      'Não foi possível gerar o link temporário de acesso ao documento.'
    )
  }

  return {
    signedUrl,
    expiresIn: ttl,
  }
}

export async function getPublicTransparencyViewUrl(
  filePath,
  expiresIn = DEFAULT_SIGNED_URL_TTL_SECONDS
) {
  return createPublicTransparencySignedUrl(filePath, {
    expiresIn,
    download: false,
  })
}

export async function getPublicTransparencyDownloadUrl(
  filePath,
  fileName,
  expiresIn = DEFAULT_SIGNED_URL_TTL_SECONDS
) {
  return createPublicTransparencySignedUrl(filePath, {
    expiresIn,
    download: fileName || true,
  })
}
