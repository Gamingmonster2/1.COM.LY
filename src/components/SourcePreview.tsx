import { useEffect, useState } from 'react'
import { BookOpen, ExternalLink, Loader2, Search, ScrollText } from 'lucide-react'
import { fetchWikipedia } from '../lib/wikipedia'
import type { AllahName, WikiResult } from '../types'

interface Props {
  name: AllahName
}

export function SourcePreview({ name }: Props) {
  const [wiki, setWiki] = useState<WikiResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setWiki(null)
    fetchWikipedia(name.ar, name.en).then((result) => {
      if (alive) {
        setWiki(result)
        setLoading(false)
      }
    })
    return () => {
      alive = false
    }
  }, [name.id, name.ar, name.en])

  const sources = [
    {
      icon: BookOpen,
      title: 'ويكيبيديا',
      body: loading ? 'جارٍ تحميل الملخص…' : wiki?.extract ?? 'لا يوجد ملخص متاح.',
      href: wiki?.url ?? `https://ar.wikipedia.org/w/index.php?search=${encodeURIComponent(name.ar)}`,
      tone: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
    },
    {
      icon: Search,
      title: 'نتائج البحث',
      body: 'بطاقات مصادر قبل مغادرة الموقع — افتح البحث الموسّع عند الحاجة.',
      href: `https://www.google.com/search?q=${encodeURIComponent(`معنى اسم الله ${name.ar}`)}`,
      tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
    },
    {
      icon: ScrollText,
      title: 'القرآن الكريم',
      body: 'ابحث عن الاسم في مصحف quran.com.ly المفتوح مع الترجمة والتفسير.',
      href: `https://quran.com.ly/?q=${encodeURIComponent(name.ar.replace(/ٱ/g, 'ا'))}`,
      tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
    },
  ]

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {sources.map((source) => {
        const Icon = source.icon
        return (
          <a
            key={source.title}
            href={source.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-200 bg-white p-3 transition hover:-translate-y-0.5 hover:border-gold-400 dark:border-slate-700 dark:bg-slate-900"
          >
            <div className={`mb-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-bold ${source.tone}`}>
              <Icon size={13} /> {source.title}
            </div>
            <p className="line-clamp-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {loading && source.title === 'ويكيبيديا' ? (
                <Loader2 size={13} className="inline animate-spin" />
              ) : (
                source.body
              )}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-islamic-teal dark:text-gold-300">
              فتح المصدر <ExternalLink size={11} />
            </span>
          </a>
        )
      })}
    </div>
  )
}
