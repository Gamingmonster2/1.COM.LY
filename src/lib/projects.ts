import type { ProjectInfo } from '../types'

export const DEFAULT_PROJECTS: ProjectInfo[] = [
  {
    id: 'quran',
    title: 'القرآن الكريم',
    subtitle: 'مصحف إلكتروني وقاعدة بيانات مفتوحة بالرسم العثماني',
    url: 'https://quran.com.ly/',
    repo: 'https://github.com/Gamingmonster2/quran.com.ly',
    stat: '٦٢٣٦',
    statLabel: 'آية متاحة كـ JSON',
    accent: 'from-emerald-500 to-teal-700',
    live: false,
  },
  {
    id: 'audio',
    title: 'البوابة الملكية للتلاوات',
    subtitle: 'تلاوة آية بآية بعدة قرّاء مع حفظ الجلسة',
    url: 'https://2.com.ly/',
    repo: 'https://github.com/Gamingmonster2/2.com',
    stat: '١٥',
    statLabel: 'قارئاً معتمداً',
    accent: 'from-amber-500 to-orange-700',
    live: false,
  },
  {
    id: 'duas',
    title: '١٠٠ دعاء',
    subtitle: 'أدعية من الكتاب والسنة الصحيحة في تطبيق ويب خفيف',
    url: 'https://5.com.ly/',
    repo: 'https://github.com/Gamingmonster2/100-Duas-Web-App',
    stat: '١٠٠',
    statLabel: 'دعاء مصوّر ومفهرس',
    accent: 'from-sky-500 to-indigo-700',
    live: false,
  },
]

export async function fetchProjects(): Promise<ProjectInfo[]> {
  try {
    const response = await fetch('/api/preview')
    if (!response.ok) return DEFAULT_PROJECTS
    const data: Array<Partial<ProjectInfo>> = await response.json()
    return DEFAULT_PROJECTS.map((project) => {
      const live = data.find((item) => item.id === project.id)
      return live
        ? {
            ...project,
            stat: live.stat ?? project.stat,
            statLabel: live.statLabel ?? project.statLabel,
            subtitle: live.subtitle ?? project.subtitle,
            live: true,
          }
        : project
    })
  } catch {
    return DEFAULT_PROJECTS
  }
}
