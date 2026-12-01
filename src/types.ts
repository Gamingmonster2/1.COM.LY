export interface AllahName {
  id: number
  ar: string
  en: string
  mean: string
  mean_ar: string
  desc: string
}

export interface WikiResult {
  extract: string
  url: string
  lang: 'ar' | 'en'
}

export interface VideoPreview {
  title: string
  author: string
  thumbnail: string
  videoId: string
}

export interface ProjectInfo {
  id: string
  title: string
  subtitle: string
  url: string
  repo: string
  stat: string
  statLabel: string
  accent: string
  live: boolean
}
