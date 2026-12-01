import { ArrowLeft, Database, ExternalLink, FileText, Github, Scale } from 'lucide-react'
import { BlurFade } from '../components/magicui/BlurFade'

interface Props {
  navigate: (path: string) => void
}

const sources = [
  {
    icon: FileText,
    title: 'نص الأسماء والمعاني',
    body: 'مأخوذ من نسخة Blogger القديمة ومحفوظ كملف JSON منظّم داخل المستودع، مع إمكانية تصحيح النص عبر Pull Request.',
    href: 'https://github.com/Gamingmonster2/1.COM.LY/blob/main/src/data/names.json',
  },
  {
    icon: Database,
    title: 'quran.com.ly Content API',
    body: 'قاعدة بيانات للقرآن بالرسم العثماني مع ترجمات وتفاسير، تُستخدم في بطاقة المعاينة الحية.',
    href: 'https://quran.com.ly/data',
  },
  {
    icon: ExternalLink,
    title: 'Wikipedia REST API',
    body: 'ملخصات الأسماء تُجلب من ويكيبيديا العربية ثم الإنجليزية كبديل، مع رابط مباشر للمصدر.',
    href: 'https://ar.wikipedia.org/',
  },
  {
    icon: Github,
    title: 'المستودع المفتوح',
    body: 'الكامل/src والوثائق وملفات النشر متاحة للجميع برخصة MIT.',
    href: 'https://github.com/Gamingmonster2/1.COM.LY',
  },
]

export function Sources({ navigate }: Props) {
  return (
    <div className="arabesque mx-auto max-w-5xl px-4 py-12">
      <button
        onClick={() => navigate('/')}
        className="mb-6 inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-islamic-teal dark:text-slate-400"
      >
        <ArrowLeft size={14} /> العودة للرئيسية
      </button>
      <BlurFade>
        <h1 className="font-kufi text-3xl font-bold text-islamic-dark dark:text-gold-100 sm:text-4xl">المصادر والترخيص</h1>
        <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600 dark:text-slate-300">
          نحرص على توثيق كل بيانات الموقع حتى يتمكن الباحثون والمطوّرون من التحقق منها وتصحيحها. أي تصحيح شرعي أو نصي يُرفق بمصدر معتمد.
        </p>
      </BlurFade>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {sources.map((source, i) => {
          const Icon = source.icon
          return (
            <BlurFade key={source.title} delay={i * 0.07}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="glass block h-full rounded-3xl border border-white/60 p-5 transition hover:-translate-y-1 hover:border-gold-400 dark:border-white/10"
              >
                <span className="mb-3 inline-flex rounded-xl bg-islamic-teal/10 p-2 text-islamic-teal dark:text-gold-300">
                  <Icon size={18} />
                </span>
                <h2 className="mb-2 text-base font-bold text-islamic-dark dark:text-gold-100">{source.title}</h2>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{source.body}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-islamic-teal dark:text-gold-300">
                  فتح المصدر <ExternalLink size={12} />
                </span>
              </a>
            </BlurFade>
          )
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-gold-500/25 bg-white/60 p-5 dark:bg-slate-900/50">
        <div className="mb-2 flex items-center gap-2 text-sm font-bold text-islamic-teal dark:text-gold-300">
          <Scale size={16} /> رخصة MIT
        </div>
        <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
          يمكنك استخدام الكود وتعديله وإعادة نشره مع ذكر المصدر. محتوى الأدعية في مشروع ٥.كوم.لي له شروطه الخاصة بعدم البيع التجاري دون إذن.
        </p>
      </div>
    </div>
  )
}
