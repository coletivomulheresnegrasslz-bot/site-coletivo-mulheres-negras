import { supabase } from './supabase'

const MEDIA_BUCKET = 'site-media'

const MONTHS_PT = [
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

export function formatNewsDatePt(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return ''
  const parts = isoDate.slice(0, 10).split('-')
  if (parts.length !== 3) return isoDate
  const [year, month, day] = parts
  const monthLabel = MONTHS_PT[Number(month) - 1]
  if (!monthLabel) return isoDate
  return `${day.padStart(2, '0')} ${monthLabel} ${year}`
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

/**
 * Busca notícias publicadas na tabela `news` do Supabase (somente leitura pública via RLS).
 * Retorna array vazio caso o Supabase não esteja configurado ou ocorra falha de rede.
 */
export async function fetchPublishedNews({ limit = 100 } = {}) {
  if (!supabase) return []

  const { data, error } = await supabase
    .from('news')
    .select('id, title, source, category, url, published_on, image_path, thumb_path, created_at')
    .eq('status', 'published')
    .order('published_on', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    throw error
  }

  return (data || [])
    .map((row) => {
      const safeUrl = sanitizeExternalUrl(row.url)
      if (!safeUrl) return null

      const dateIso = typeof row.published_on === 'string' ? row.published_on.slice(0, 10) : ''
      const imageUrl = getPublicNewsImageUrl(row.thumb_path || row.image_path)
      const fullImageUrl = getPublicNewsImageUrl(row.image_path || row.thumb_path)

      return {
        id: row.id,
        title: row.title,
        source: row.source,
        category: row.category || 'Na Mídia',
        url: safeUrl,
        date: dateIso,
        year: dateIso.slice(0, 4),
        dateDisplay: formatNewsDatePt(dateIso),
        image: imageUrl,
        fullImage: fullImageUrl,
        imageAlt: `Imagem da matéria: ${row.title}`,
        fromSupabase: true,
      }
    })
    .filter(Boolean)
}
