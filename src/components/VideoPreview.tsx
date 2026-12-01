import { useEffect, useState } from 'react'
import { ExternalLink, Film, Loader2, Play } from 'lucide-react'
import { buildSearchQuery, fetchVideoPreview, youtubeEmbedUrl, youtubeWatchUrl } from '../lib/video'
import type { AllahName, VideoPreview as VideoPreviewData } from '../types'

interface Props {
  name: AllahName
}

export function VideoPreview({ name }: Props) {
  const [video, setVideo] = useState<VideoPreviewData | null>(null)
  const [loading, setLoading] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setVideo(null)
    setPlaying(false)
    fetchVideoPreview(buildSearchQuery(name.ar, name.en)).then((result) => {
      if (alive) {
        setVideo(result)
        setLoading(false)
      }
    })
    return () => {
      alive = false
    }
  }, [name.id, name.ar, name.en])

  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(buildSearchQuery(name.ar, name.en))}`

  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/50">
        <Loader2 size={16} className="animate-spin" /> نبحث عن فيديو مرتبط بالاسم…
      </div>
    )
  }

  if (!video) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm dark:border-slate-700">
        <p className="mb-3 text-slate-600 dark:text-slate-300">
          لم نعثر على معاينة تلقائية. يمكنك فتح البحث على يوتيوب مباشرة.
        </p>
        <a
          href={searchUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
        >
          <Film size={14} /> بحث في يوتيوب <ExternalLink size={13} />
        </a>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="relative aspect-video w-full bg-slate-900">
        {playing ? (
          <iframe
            className="h-full w-full"
            src={youtubeEmbedUrl(video.videoId)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="group relative h-full w-full"
            aria-label={`تشغيل ${video.title}`}
          >
            <img src={video.thumbnail} alt="" className="h-full w-full object-cover opacity-90" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/40">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-110">
                <Play size={22} fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 p-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">{video.title}</p>
          <p className="truncate text-xs text-slate-500">{video.author}</p>
        </div>
        <a
          href={youtubeWatchUrl(video.videoId)}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-lg bg-slate-100 p-2 text-slate-500 hover:text-islamic-teal dark:bg-slate-800"
          title="فتح على يوتيوب"
        >
          <ExternalLink size={15} />
        </a>
      </div>
    </div>
  )
}
