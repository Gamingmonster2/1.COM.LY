const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

interface Env {}
type Context = { request: Request; env: Env }

const arabicNumber = (value: number) => new Intl.NumberFormat('ar-EG').format(value)

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: cors })
}

async function quranStats() {
  const response = await fetch('https://quran.com.ly/assets/data/quran.json')
  if (!response.ok) return null
  const text = await response.text()
  try {
    const data = JSON.parse(text) as unknown
    let count = 0
    if (Array.isArray(data)) count = data.length
    else if (data && typeof data === 'object') {
      const obj = data as Record<string, unknown>
      for (const key of ['verses', 'ayahs', 'data', 'quran']) {
        const value = obj[key]
        if (Array.isArray(value)) {
          count = value.length
          break
        }
      }
      if (!count) count = (text.match(/"(?:id|numberInQuran|verseKey)"\s*:/g) ?? []).length
    }
    if (!count) return null
    return { stat: arabicNumber(count), statLabel: 'آية متاحة كـ JSON' }
  } catch {
    return null
  }
}

async function audioStats() {
  const response = await fetch('https://2.com.ly/')
  if (!response.ok) return null
  const html = await response.text()
  const reciters = [
    'مشاري', 'الغامدي', 'السديس', 'المنشاوي', 'الحصري', 'الحواشي', 'سعد', 'عبد الباسط',
    'محمد صديق', 'جبرين', 'الشمري', 'القحطاني', 'عبدالله', 'فارس', 'خالد',
  ]
  const found = reciters.filter((name) => html.includes(name))
  if (!found.length) return null
  return { stat: arabicNumber(found.length), statLabel: 'قارئاً معتمداً' }
}

async function duasStats() {
  const response = await fetch('https://5.com.ly/')
  if (!response.ok) return null
  const html = await response.text()
  const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim()
  if (!title) return null
  return { stat: '١٠٠', statLabel: 'دعاء صحيح — ' + title.slice(0, 42) }
}

export async function onRequestGet({}: Context) {
  const results = await Promise.allSettled([quranStats(), audioStats(), duasStats()])
  const [quran, audio, duas] = results.map((result) => (result.status === 'fulfilled' ? result.value : null))

  return json([
    quran ? { id: 'quran', ...quran } : null,
    audio ? { id: 'audio', ...audio } : null,
    duas ? { id: 'duas', ...duas } : null,
  ].filter(Boolean))
}
