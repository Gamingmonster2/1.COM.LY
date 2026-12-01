import { useMemo } from 'react'
import namesData from '../data/names.json'
import type { AllahName } from '../types'

const names = namesData as AllahName[]

export function EmbedPreview() {
  const params = new URLSearchParams(window.location.search)
  const theme = params.get('theme') === 'dark' ? 'dark' : 'light'
  const limit = Math.min(12, Math.max(1, Number(params.get('limit')) || 5))
  const title = params.get('title') || 'أسماء الله الحسنى'
  const rtl = params.get('rtl') !== '0'

  const items = useMemo(() => names.slice(0, limit), [limit])

  return (
    <div
      dir={rtl ? 'rtl' : 'ltr'}
      className={`min-h-screen p-3 font-sans ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}
    >
      <div
        className={`rounded-2xl border p-4 shadow-sm ${
          theme === 'dark' ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold">{title}</h2>
          <a
            href="https://1.com.ly/"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-bold text-islamic-teal hover:underline dark:text-gold-300"
          >
            1.com.ly ←
          </a>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {items.map((name) => (
            <a
              key={name.id}
              href={`https://1.com.ly/?name=${name.id}`}
              target="_blank"
              rel="noreferrer"
              className={`rounded-xl border p-2 text-center transition hover:border-gold-400 ${
                theme === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <span className="block font-serif text-base leading-relaxed text-islamic-teal dark:text-gold-200">
                {name.ar}
              </span>
              <span className="block text-[10px] text-slate-500">{name.mean_ar}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
