import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
}

const sparkles = [
  { left: '8%', top: '18%', delay: 0 },
  { left: '82%', top: '12%', delay: 0.6 },
  { left: '68%', top: '78%', delay: 1.1 },
  { left: '22%', top: '84%', delay: 1.7 },
]

export function SparklesText({ children, className = '' }: Props) {
  return (
    <span className={`relative inline-block ${className}`}>
      {sparkles.map((s) => (
        <motion.span
          key={`${s.left}-${s.top}`}
          aria-hidden="true"
          className="absolute text-gold-400 text-sm"
          style={{ left: s.left, top: s.top }}
          animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 0.6], rotate: [0, 90, 180] }}
          transition={{ duration: 2.4, delay: s.delay, repeat: Infinity }}
        >
          ✦
        </motion.span>
      ))}
      <span className="relative z-10">{children}</span>
    </span>
  )
}
