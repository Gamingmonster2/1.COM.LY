import { ArrowLeft } from 'lucide-react'
import { EmbedGenerator } from '../components/EmbedGenerator'
import { BlurFade } from '../components/magicui/BlurFade'

interface Props {
  navigate: (path: string) => void
}

export function Embed({ navigate }: Props) {
  return (
    <div className="arabesque mx-auto max-w-6xl px-4 py-12">
      <button
        onClick={() => navigate('/')}
        className="mb-6 inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-islamic-teal dark:text-slate-400"
      >
        <ArrowLeft size={14} /> العودة للرئيسية
      </button>
      <BlurFade>
        <div className="mb-8 max-w-2xl">
          <h1 className="font-kufi text-3xl font-bold text-islamic-dark dark:text-gold-100 sm:text-4xl">ضمّن الموقع في موقعك</h1>
          <p className="mt-3 text-sm leading-8 text-slate-600 dark:text-slate-300">
            اختر الشكل والمظهر وعدد الأسماء، ثم انسخ الكود والصقه في موقعك. لا تحتاج إلى أي إعدادات برمجية إضافية.
          </p>
        </div>
      </BlurFade>
      <EmbedGenerator />
    </div>
  )
}
