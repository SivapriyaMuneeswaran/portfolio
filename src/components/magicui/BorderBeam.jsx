import { motion, useReducedMotion } from 'framer-motion'

// Adapted from Magic UI BorderBeam (https://magicui.design/r/border-beam.json)
export function BorderBeam({
  size = 110,
  duration = 9,
  delay = 0,
  colorFrom = '#10b981',
  colorTo = '#86efac',
  borderWidth = 1.5,
  reverse = false,
  initialOffset = 0,
  className = '',
}) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      className={`magic-border-beam-wrap ${className}`.trim()}
      style={{ '--beam-width': `${borderWidth}px` }}
    >
      <motion.div
        className="magic-border-beam"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          '--beam-from': colorFrom,
          '--beam-to': colorTo,
        }}
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay: -delay,
        }}
      />
    </div>
  )
}
