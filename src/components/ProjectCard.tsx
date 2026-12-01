import { ArrowUpLeft, Github, Radio } from 'lucide-react'
import type { ProjectInfo } from '../types'

interface Props {
  project: ProjectInfo
}

export function ProjectCard({ project }: Props) {
  return (
    <article className="glass relative flex flex-col overflow-hidden rounded-3xl border border-white/60 p-5 transition hover:-translate-y-1 dark:border-white/10">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-l ${project.accent}`} />
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-islamic-dark dark:text-gold-100">{project.title}</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{project.subtitle}</p>
        </div>
        <span className={`rounded-full bg-gradient-to-l p-2 text-white ${project.accent}`}>
          <Radio size={16} />
        </span>
      </div>

      <div className="mb-5 rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-900/70">
        <span className="block font-serif text-3xl text-islamic-teal dark:text-gold-300">{project.stat}</span>
        <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
          {project.statLabel}
        </span>
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          <span className={`h-1.5 w-1.5 rounded-full ${project.live ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          {project.live ? 'معاينة حية' : 'بيانات مرجعية'}
        </span>
      </div>

      <div className="mt-auto flex gap-2">
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-islamic-teal px-3 py-2 text-xs font-bold text-white hover:bg-islamic-dark"
        >
          افتح الموقع <ArrowUpLeft size={13} />
        </a>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:border-gold-400 dark:border-slate-700 dark:text-slate-300"
        >
          <Github size={14} /> المستودع
        </a>
      </div>
    </article>
  )
}
