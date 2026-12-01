import { useCallback, useEffect, useState } from 'react'
import { Github, Home, LayoutTemplate, PanelsTopLeft, ScrollText } from 'lucide-react'
import { Home as HomePage } from './pages/Home'
import { Projects } from './pages/Projects'
import { Embed } from './pages/Embed'
import { Sources } from './pages/Sources'
import { EmbedPreview } from './pages/EmbedPreview'

const nav = [
  { path: '/', label: 'الرئيسية', icon: Home },
  { path: '/projects', label: 'المشاريع', icon: PanelsTopLeft },
  { path: '/embed', label: 'التضمين', icon: LayoutTemplate },
  { path: '/sources', label: 'المصادر', icon: ScrollText },
]

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string) => {
    if (to === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', to)
    setPath(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  if (path === '/embed-preview') return <EmbedPreview />

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/60 via-white to-teal-50/40 text-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-gold-500/20 bg-white/80 backdrop-blur-xl dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-kufi text-sm font-bold text-islamic-dark dark:text-gold-100 sm:text-base"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-islamic-teal text-xs text-white">
             ٩٩
            </span>
            أسماء الله الحسنى
          </button>
          <nav className="flex items-center gap-1">
            {nav.map(({ path: to, label, icon: Icon }) => (
              <button
                key={to}
                onClick={() => navigate(to)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-bold transition sm:px-3 sm:text-xs ${
                  path === to
                    ? 'bg-islamic-teal text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon size={14} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {path === '/' && (
          <HomePage dark={dark} toggleDark={() => setDark((value) => !value)} navigate={navigate} />
        )}
        {path === '/projects' && <Projects navigate={navigate} />}
        {path === '/embed' && <Embed navigate={navigate} />}
        {path === '/sources' && <Sources navigate={navigate} />}
        {!['/', '/projects', '/embed', '/sources'].includes(path) && (
          <div className="mx-auto max-w-xl px-4 py-20 text-center">
            <h1 className="mb-3 text-2xl font-bold">الصفحة غير موجودة</h1>
            <button
              onClick={() => navigate('/')}
              className="rounded-xl bg-islamic-teal px-4 py-2 text-sm font-bold text-white"
            >
              العودة للرئيسية
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-gold-500/20 bg-white/60 py-6 dark:bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-slate-500 sm:flex-row sm:text-right">
          <p>صدقة جارية — أسماء الله الحسنى · 1.com.ly</p>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/sources')} className="hover:text-islamic-teal dark:hover:text-gold-300">المصادر</button>
            <button onClick={() => navigate('/embed')} className="hover:text-islamic-teal dark:hover:text-gold-300">التضمين</button>
            <a
              href="https://github.com/Gamingmonster2/1.COM.LY"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-islamic-teal dark:hover:text-gold-300"
            >
              <Github size={13} /> GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
