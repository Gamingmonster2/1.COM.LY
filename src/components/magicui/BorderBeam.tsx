interface Props {
  delay?: number
  color?: string
  duration?: number
}

export function BorderBeam({ delay = 0, color = '#D4AF37', duration = 5 }: Props) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      <span
        className="absolute inset-[-120%] animate-[beam_5s_linear_infinite]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 300deg, ${color} 330deg, transparent 360deg)`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    </span>
  )
}
