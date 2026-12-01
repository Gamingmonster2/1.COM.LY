import type { WikiResult } from '../types'

function normalizeArabic(value: string) {
  return value.replace(/ٱ/g, 'ا').replace(/ٲ/g, 'أ').replace(/ٳ/g, 'إ')
}

async function getSummary(lang: 'ar' | 'en', title: string): Promise<WikiResult | null> {
  const base = lang === 'ar' ? 'https://ar.wikipedia.org/api/rest_v1/page/summary/' : 'https://en.wikipedia.org/api/rest_v1/page/summary/'
  try {
    const response = await fetch(base + encodeURIComponent(title))
    if (!response.ok) return null
    const data = await response.json()
    if (!data.extract) return null
    return {
      extract: data.extract,
      url: data.content_urls?.desktop?.page ?? `https://${lang}.wikipedia.org/`,
      lang,
    }
  } catch {
    return null
  }
}

export async function fetchWikipedia(ar: string, en: string): Promise<WikiResult> {
  const arResult = await getSummary('ar', normalizeArabic(ar))
  if (arResult) return arResult

  const enResult = await getSummary('en', en.replace(/\s+/g, '_'))
  if (enResult) return enResult

  const searchTitle = normalizeArabic(ar)
  return {
    extract: 'لم نعثر على ملخص مباشر في ويكيبيديا. يمكنك البحث يدوياً وقراءة المصادر المرتبطة بالاسم.',
    url: `https://ar.wikipedia.org/w/index.php?search=${encodeURIComponent(searchTitle)}`,
    lang: 'ar',
  }
}
