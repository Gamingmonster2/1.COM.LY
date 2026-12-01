import { useEffect, useState } from 'react'
import { ArrowLeft, Github, RefreshCw } from 'lucide-react'
import { DEFAULT_PROJECTS, fetchProjects } from '../lib/projects'
import type { ProjectInfo } from '../types'
import { ProjectCard } from '../components/ProjectCard'
import { BlurFade } from '../components/magicui/BlurFade'

interface Props {
  navigate: (path: string) => void
}

export function Projects({ navigate }: Props) {
  const [projects, setProjects] = useState<ProjectInfo[]>(DEFAULT_PROJECTS)
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    fetchProjects().then((data) => {
      setProjects(data)
      setLoading(false)
    })
  }

  useEffect(load, [])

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
          <h1 className="font-kufi text-3xl font-bold text-islamic-dark dark:text-gold-100 sm:text-4xl">مشاريعنا</h1>
          <p className="mt-3 text-sm leading-8 text-slate-600 dark:text-slate-300">
            ثلاثة مشاريع متكاملة تعمل معاً: مصحف مفتوح البيانات، بوابة تلاوات صوتية، وتطبيق أدعية. البطاقات تعرض معاينة حية من بيانات كل مشروع عند توفرها، وتبقى صالحة للاستخدام عند انقطاع المصدر.
          </p>
        </div>
      </BlurFade>

      <div className="mb-4 flex items-center gap-2">
        <button
          onClick={load}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-xs font-bold text-slate-600 hover:border-gold-400 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> تحديث المعاينة
        </button>
        <span className="text-[11px] text-slate-400">المصادر: quran.com.ly · 2.com.ly · 5.com.ly</span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((project, i) => (
          <BlurFade key={project.id} delay={i * 0.08}>
            <ProjectCard project={project} />
          </BlurFade>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-dashed border-gold-500/30 p-6 text-center">
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">
          كل المشاريع مفتوحة المصدر على GitHub ويمكنك المساهمة فيها أو الإبلاغ عن الأخطاء.
        </p>
        <a
          href="https://github.com/Gamingmonster2"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold text-white hover:bg-slate-700 dark:bg-slate-700"
        >
          <Github size={14} /> صفحة GitHub
        </a>
      </div>
    </div>
  )
}
