import type { VideoPreview } from '../types'

export function buildSearchQuery(ar: string, en: string) {
  return `اسم الله ${ar.replace(/ٱ/g, 'ا')} معنى | Allah name ${en} meaning`
}

export async function fetchVideoPreview(query: string): Promise<VideoPreview | null> {
  try {
    const response = await fetch(`/api/video?q=${encodeURIComponent(query)}`)
    if (!response.ok) return null
    const data = await response.json()
    if (!data?.videoId) return null
    return {
      videoId: data.videoId,
      title: data.title ?? 'فيديو مرتبط بالاسم',
      author: data.author ?? 'قناة على يوتيوب',
      thumbnail: data.thumbnail ?? `https://i.ytimg.com/vi/${data.videoId}/hqdefault.jpg`,
    }
  } catch {
    return null
  }
}

export function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`
}

export function youtubeEmbedUrl(videoId: string) {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
}
