const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=1800' },
  })
}

interface Env {}
type Context = { request: Request; env: Env }

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: cors })
}

export async function onRequestGet({ request }: Context) {
  const q = new URL(request.url).searchParams.get('q')?.trim()
  if (!q) return json({ error: 'missing q' }, 400)

  try {
    const response = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&hl=ar`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; 1comly-preview/1.0)' },
    })
    if (!response.ok) return json(null)

    const html = await response.text()
    const idMatch = html.match(/"videoId":"([\w-]{11})"/)
    const videoId = idMatch?.[1]
    if (!videoId) return json(null)

    const titleMatch = html.match(/"title":\{"runs":\[\{"text":"((?:\\.|[^"\\])*)"/)
    let title = q
    if (titleMatch?.[1]) {
      try {
        title = JSON.parse(`"${titleMatch[1]}"`) as string
      } catch {
        title = titleMatch[1]
      }
    }

    const authorMatch = html.match(/"ownerText":\{"runs":\[\{"text":"((?:\\.|[^"\\])*)"/)
    let author = 'قناة على يوتيوب'
    if (authorMatch?.[1]) {
      try {
        author = JSON.parse(`"${authorMatch[1]}"`) as string
      } catch {
        author = authorMatch[1]
      }
    }

    return json({
      videoId,
      title,
      author,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    })
  } catch {
    return json(null)
  }
}
