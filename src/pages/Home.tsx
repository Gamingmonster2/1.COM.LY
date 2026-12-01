import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpLeft,
  Download,
  Grid2X2,
  LayoutList,
  Moon,
  Search,
  Sun,
  Sparkles,
} from 'lucide-react'
import namesData from '../data/names.json'
import type { AllahName } from '../types'
import { NameCard } from '../components/NameCard'
import { NameModal } from '../components/NameModal'
import { BlurFade } from '../components/magicui/BlurFade'
import { BorderBeam } from '../components/magicui/BorderBeam'
import { SparklesText } from '../components/magicui/SparklesText'
import { ShinyButton } from '../components/magicui/ShinyButton'

const names = namesData as AllahName[]

interface Props {
  dark: boolean
  toggleDark: () => void
  navigate: (path: string) => void
}

function nameOfTheDay() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const day = Math.floor((now.getTime() - start.getTime()) / 86400000)
  return names[day % names.length]
}

export function Home({ dark, toggleDark, navigate }: Props) {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [selected, setSelected] = useState<AllahName | null>(null)
  const [installPrompt, setInstallPrompt] = useState<Event | null>(null)
  const daily = useMemo(nameOfTheDay, [])

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get('name'))
    if (id >= 1 && id <= 99) setSelected(names[id - 1])
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim()
    if (!q) return names
    return names.filter((n) =>
      [n.ar, n.en, n.mean, n.mean_ar, String(n.id)].some((value) =>
        value.includes(q) || value.replace(/ٱ/g, 'ا').includes(q),
      ),
    )
  }, [query])

  const install = async () => {
    if (!installPrompt) return
    const event = installPrompt as Event & { prompt?: () => Promise<void> }
    await event.prompt?.()
    setInstallPrompt(null)
  }

  return (
    <div className="arabesque">
      <section className="relative overflow-hidden pb-10 pt-14 text-center sm:pt-20">
        <div className="pointer-events-none absolute -top-32 right-1/4 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-islamic-teal/15 blur-3xl" />
        <BlurFade>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-white/70 px-4 py-1.5 text-xs font-bold text-gold-700 dark:bg-slate-900/60 dark:text-gold-300">
            <Sparkles size={14} /> وَلِلَّهِ ٱلْأَسْمَآءُ ٱلْحُسْنَىٰ فَٱدْعُوهُ بِهَا
          </span>
        </BlurFade>
        <BlurFade delay={0.1}>
          <h1 className="font-kufi text-4xl font-bold text-islamic-dark dark:text-gold-100 sm:text-6xl">
            <SparklesText>أسماء الله الحسنى</SparklesText>
          </h1>
        </BlurFade>
        <BlurFade delay={0.2}>
          <p className="mx-auto mt-5 max-w-2xl px-4 text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
            تسع وتسون اسماً جاءت في القرآن والسنة، مع المعاني والتفاصيل والمصادر والمعاينات داخل الموقع — مفتوحة المصدر ومتاحة للجميع.
          </p>
        </BlurFade>
        <BlurFade delay={0.3}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <ShinyButton onClick={() => document.getElementById('names')?.scrollIntoView({ behavior: 'smooth' })}>
              ابدأ التصفح
            </ShinyButton>
            <button
              onClick={() => navigate('/projects')}
              className="rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-gold-400 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200"
            >
              مشاريعنا
            </button>
            <button
              onClick={toggleDark}
              className="rounded-xl border border-slate-200 bg-white/70 p-2.5 text-slate-600 transition hover:border-gold-400 dark:border-slate-700 dark:bg-slate-900/60 dark:text-gold-300"
              aria-label={dark ? 'الوضع الفاتح' : 'الوضع الداكن'}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            {installPrompt && (
              <button
                onClick={install}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200"
              >
                <Download size={15} /> تثبيت التطبيق
              </button>
            )}
          </div>
        </BlurFade>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="glass relative mb-8 overflow-hidden rounded-3xl border border-gold-500/25 p-5 sm:p-6">
          <BorderBeam />
          <div className="relative z-10 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="text-center sm:text-right">
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-gold-500/15 px-3 py-1 text-[11px] font-bold text-gold-700 dark:text-gold-300">
                <Sparkles size={12} /> اسم اليوم
              </span>
              <p className="font-serif text-3xl text-islamic-dark dark:text-gold-100">{daily.ar}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{daily.mean_ar} — {daily.en}</p>
            </div>
            <button
              onClick={() => setSelected(daily)}
              className="rounded-xl bg-islamic-teal px-5 py-2.5 text-sm font-bold text-white hover:bg-islamic-dark"
            >
              اقرأ التفاصيل
            </button>
          </div>
        </div>

        <div id="names" className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث بالعربية أو الإنجليزية أو الرقم…"
              className="w-full rounded-2xl border border-slate-200 bg-white/80 py-2.5 pr-10 pl-4 text-sm outline-none transition focus:border-gold-400 dark:border-slate-700 dark:bg-slate-900/70"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">{filtered.length} اسم</span>
            <div className="flex rounded-xl border border-slate-200 bg-white/70 p-1 dark:border-slate-700 dark:bg-slate-900/60">
              <button
                onClick={() => setView('grid')}
                className={`rounded-lg p-1.5 ${view === 'grid' ? 'bg-islamic-teal text-white' : 'text-slate-500'}`}
                aria-label="شبكة"
              >
                <Grid2X2 size={16} />
              </button>
              <button
                onClick={() => setView('list')}
                className={`rounded-lg p-1.5 ${view === 'list' ? 'bg-islamic-teal text-white' : 'text-slate-500'}`}
                aria-label="قائمة"
              >
                <LayoutList size={16} />
              </button>
            </div>
          </div>
        </div>

        <motion.div layout className={view === 'grid' ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5' : 'space-y-2'}>
          <AnimatePresence mode="popLayout">
            {filtered.map((name) => (
              <NameCard key={name.id} name={name} view={view} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-slate-500">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>
        )}

        <div className="my-10 flex flex-wrap items-center justify-center gap-3 rounded-3xl border border-gold-500/20 bg-white/60 p-5 text-center dark:bg-slate-900/50">
          <span className="text-sm text-slate-600 dark:text-slate-300">تريد عرض هذا الموقع داخل موقعك؟</span>
          <button
            onClick={() => navigate('/embed')}
            className="inline-flex items-center gap-1 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-gold-400"
          >
           احصل على كود التضمين <ArrowUpLeft size={13} />
          </button>
        </div>
      </section>

      <NameModal name={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
