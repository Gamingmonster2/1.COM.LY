import { motion } from 'framer-motion'
import { ArrowLeft, Copy } from 'lucide-react'
import type { MouseEvent } from 'react'
import type { AllahName } from '../types'
import { copyText } from '../lib/share'

interface Props {
  name: AllahName
  view: 'grid' | 'list'
  onOpen: (name: AllahName) => void
}

export function NameCard({ name, view, onOpen }: Props) {
  const copy = async (event: MouseEvent) => {
    event.stopPropagation()
    await copyText(`${name.ar} — ${name.mean_ar}\n${name.mean}`)
  }

  if (view === 'list') {
    return (
      <motion.button
        layout
        onClick={() => onOpen(name)}
        className="flex w-full items-center gap-4 rounded-2xl border border-gold-500/20 bg-white/80 px-4 py-3 text-right transition hover:border-gold-500/60 hover:bg-white dark:bg-slate-900/70 dark:hover:bg-slate-900"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-islamic-teal/10 text-xs font-bold text-islamic-teal dark:text-gold-300">
          {name.id}
        </span>
        <span className="flex-1">
          <span className="block font-serif text-xl text-islamic-dark dark:text-gold-100">{name.ar}</span>
          <span className="block text-xs text-slate-500 dark:text-slate-400">{name.mean_ar}</span>
        </span>
        <span className="hidden text-sm text-slate-500 md:block dark:text-slate-400">{name.en}</span>
        <span
          role="button"
          tabIndex={0}
          onClick={copy}
          onKeyDown={(e) => e.key === 'Enter' && copy(e as unknown as MouseEvent)}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-islamic-teal dark:hover:bg-slate-800"
          aria-label="نسخ الاسم والمعنى"
        >
          <Copy size={16} />
        </span>
        <ArrowLeft size={16} className="text-slate-300" />
      </motion.button>
    )
  }

  return (
    <motion.button
      layout
      whileHover={{ y: -4 }}
      onClick={() => onOpen(name)}
      className="name-card group relative flex min-h-[150px] flex-col items-center justify-center gap-2 overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-b from-white to-amber-50/50 p-4 text-center dark:from-slate-900 dark:to-slate-950"
    >
      <span className="absolute right-3 top-3 rounded-full bg-islamic-teal/10 px-2 py-0.5 text-[10px] font-bold text-islamic-teal dark:text-gold-300">
        {name.id}
      </span>
      <span
        role="button"
        tabIndex={0}
        onClick={copy}
        onKeyDown={(e) => e.key === 'Enter' && copy(e as unknown as MouseEvent)}
        className="absolute left-3 top-3 rounded-lg p-1.5 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:bg-white hover:text-islamic-teal"
        aria-label="نسخ الاسم والمعنى"
      >
        <Copy size={14} />
      </span>
      <span className="font-serif text-2xl leading-relaxed text-islamic-dark dark:text-gold-100 sm:text-3xl">
        {name.ar}
      </span>
      <span className="text-[11px] font-medium tracking-wide text-gold-600 dark:text-gold-300">{name.en}</span>
      <span className="text-xs text-slate-600 dark:text-slate-400">{name.mean_ar}</span>
    </motion.button>
  )
}
