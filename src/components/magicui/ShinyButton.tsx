import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function ShinyButton({ children, className = '', ...props }: Props) {
  return (
    <button
      {...props}
      className={`group relative overflow-hidden rounded-xl bg-islamic-teal px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-teal-900/20 transition hover:bg-islamic-dark disabled:opacity-60 ${className}`}
    >
      <span className="pointer-events-none absolute inset-y-0 -left-full w-full -skew-x-12 bg-white/25 transition-all duration-700 group-hover:left-full" />
      <span className="relative z-10">{children}</span>
    </button>
  )
}
