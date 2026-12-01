import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, ExternalLink, Share2, X } from 'lucide-react'
import { copyText, shareText, socialLinks } from '../lib/share'
import type { AllahName } from '../types'
import { BlurFade } from './magicui/BlurFade'
import { SourcePreview } from './SourcePreview'
import { VideoPreview } from './VideoPreview'

interface Props {
  name: AllahName | null
  onClose: () => void
}

type Tab = 'meaning' | 'sources' | 'video'

export function NameModal({ name, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('meaning')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setTab('meaning')
    setCopied(false)
  }, [name?.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const text = name ? `${name.ar} — ${name.mean_ar}\n${name.mean}\n${name.desc}` : ''
  const url = typeof window !== 'undefined' ? window.location.origin + '/?name=' + (name?.id ?? '') : 'https://1.com.ly/'
  const links = socialLinks(text, url)

  const doCopy = async () => {
    await copyText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <AnimatePresence>
      {name && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`تفاصيل ${name.ar}`}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-3d arabesque max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] p-5 sm:p-7"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="mb-1 block text-[11px] font-bold text-gold-600 dark:text-gold-300">
                  الاسم رقم {name.id} من ٩٩
                </span>
                <h2 className="font-serif text-3xl leading-relaxed text-islamic-dark dark:text-gold-100 sm:text-4xl">
                  {name.ar}
                </h2>
                <p className="mt-1 text-sm text-gold-600 dark:text-gold-300">{name.en} — {name.mean}</p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                aria-label="إغلاق"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {([
                ['meaning', 'المعنى'],
                ['sources', 'المصادر والمعاينة'],
                ['video', 'فيديو داخل الموقع'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    tab === id
                      ? 'bg-islamic-teal text-white shadow'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <BlurFade key={tab + name.id} delay={0.05}>
              {tab === 'meaning' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-gold-500/25 bg-white/70 p-4 dark:bg-slate-900/60">
                    <h3 className="mb-2 text-sm font-bold text-islamic-teal dark:text-gold-300">المعنى بالعربية</h3>
                    <p className="text-sm leading-8 text-slate-700 dark:text-slate-200">{name.mean_ar}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                    <h3 className="mb-2 text-sm font-bold text-islamic-teal dark:text-gold-300">Meaning in English</h3>
                    <p className="text-sm leading-7 text-slate-700 dark:text-slate-200">{name.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={doCopy}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold text-white hover:bg-slate-700 dark:bg-slate-700"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'تم النسخ' : 'نسخ النص'}
                    </button>
                    <button
                      onClick={() => shareText(text)}
                      className="inline-flex items-center gap-2 rounded-xl bg-islamic-teal px-4 py-2 text-xs font-bold text-white hover:bg-islamic-dark"
                    >
                      <Share2 size={14} /> مشاركة
                    </button>
                    {Object.entries(links).map(([key, href]) => (
                      <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold capitalize text-slate-600 hover:border-gold-400 dark:border-slate-700 dark:text-slate-300"
                      >
                        {key} <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'sources' && <SourcePreview name={name} />}
              {tab === 'video' && <VideoPreview name={name} />}
            </BlurFade>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
