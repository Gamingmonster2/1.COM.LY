import { useMemo, useState } from 'react'
import { Check, Copy, Info, Monitor, Smartphone } from 'lucide-react'
import { copyText } from '../lib/share'
import { BlurFade } from './magicui/BlurFade'
import { ShinyButton } from './magicui/ShinyButton'

type Kind = 'iframe' | 'widget'

export function EmbedGenerator() {
  const [kind, setKind] = useState<Kind>('iframe')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [limit, setLimit] = useState(5)
  const [title, setTitle] = useState('أسماء الله الحسنى')
  const [copied, setCopied] = useState(false)

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://1.com.ly'
  const previewUrl = `${origin}/embed-preview?theme=${theme}&limit=${limit}&title=${encodeURIComponent(title)}&rtl=1`

  const code = useMemo(() => {
    if (kind === 'iframe') {
      return `<iframe
  src="${previewUrl}"
  title="${title}"
  width="100%"
  height="240"
  style="border:0;border-radius:16px;direction:rtl"
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
></iframe>`
    }
    return `<!-- ضع هذا السطر حيث تريد ظهور الوidget -->
<div id="asma-allah-widget"></div>
<script src="${origin}/embed.js"
  data-theme="${theme}"
  data-limit="${limit}"
  data-title="${title}"
  data-rtl="1"
  defer
></script>`
  }, [kind, origin, previewUrl, theme, limit, title])

  const copy = async () => {
    await copyText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="glass rounded-3xl border border-white/60 p-5 dark:border-white/10">
        <h2 className="mb-4 text-lg font-bold text-islamic-dark dark:text-gold-100">اضبط المعاينة</h2>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">طريقة العرض</label>
            <div className="flex gap-2">
              {([
                ['iframe', 'إطار iframe', Monitor],
                ['widget', 'سكربت جاهز', Smartphone],
              ] as const).map(([id, label, Icon]) => (
                <button
                  key={id}
                  onClick={() => setKind(id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    kind === id
                      ? 'bg-islamic-teal text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Icon size={14} /> {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">المظهر</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="light">فاتح</option>
                <option value="dark">داكن</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">عدد الأسماء</label>
              <select
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                {[3, 5, 9, 12].map((n) => (
                  <option key={n} value={n}>{n} أسماء</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">العنوان</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900/60">
            <p className="mb-2 text-[11px] font-bold text-slate-500">معاينة مباشرة</p>
            <iframe
              key={previewUrl}
              src={previewUrl}
              title="معاينة التضمين"
              className="h-60 w-full rounded-xl border-0 bg-white"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <BlurFade>
          <div className="glass rounded-3xl border border-white/60 p-5 dark:border-white/10">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-islamic-dark dark:text-gold-100">الكود جاهز للنسخ</h2>
              <ShinyButton onClick={copy}>
                {copied ? <span className="inline-flex items-center gap-1"><Check size={14} /> تم</span> : <span className="inline-flex items-center gap-1"><Copy size={14} /> نسخ</span>}
              </ShinyButton>
            </div>
            <textarea
              readOnly
              value={code}
              onFocus={(e) => e.target.select()}
              dir="ltr"
              className="h-56 w-full resize-none rounded-2xl bg-slate-950 p-4 font-mono text-[11px] leading-5 text-emerald-200"
            />
          </div>
        </BlurFade>

        <div className="glass rounded-3xl border border-white/60 p-5 dark:border-white/10">
          <h2 className="mb-3 text-lg font-bold text-islamic-dark dark:text-gold-100">خطوات الاستخدام</h2>
          <ol className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <li><b>١.</b> انسخ الكود من الصندوق أعلاه.</li>
            <li><b>٢.</b> افتح ملف HTML في موقعك أو أداة إضافة كود (مثل Elementor / Custom HTML).</li>
            <li><b>٣.</b> الصق الكود في المكان الذي تريد ظهور المعاينة فيه ثم احفظ التغييرات.</li>
            <li><b>٤.</b> حدّث الصفحة وستظهر أسماء الله الحسنى داخل موقعك مباشرة.</li>
          </ol>
          <div className="mt-4 flex gap-2 rounded-2xl bg-amber-50 p-3 text-xs leading-6 text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            <Info size={16} className="mt-0.5 shrink-0" />
            <span>
              إن كانت سياسة الأمان CSP في موقعك تمنع iframe، استخدم الرابط البديل:
              <a className="mr-1 font-bold underline" href={previewUrl} target="_blank" rel="noreferrer">افتح المعاينة</a>
              . يمكنك أيضاً رفع ملف <code>embed.js</code> على موقعك وتعديل رابط المصدر فيه.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
