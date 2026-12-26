import { useCallback } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'

// Adapted from Magic UI MagicCard (https://magicui.design/r/magic-card.json)
export function MagicCard({
  children,
  className = '',
  style,
  gradientSize = 240,
  gradientColor = '#22c55e',
  gradientOpacity = 0.09,
  gradientFrom = '#10b981',
  gradientTo = '#86efac',
  surfaceColor = 'var(--surface)',
  borderColor = 'var(--line)',
}) {
  const prefersReduced = useReducedMotion()
  const mouseX = useMotionValue(-gradientSize)
  const mouseY = useMotionValue(-gradientSize)

  const handlePointerMove = useCallback(
    (event) => {
      if (prefersReduced) return
      const rect = event.currentTarget.getBoundingClientRect()
      mouseX.set(event.clientX - rect.left)
      mouseY.set(event.clientY - rect.top)
    },
    [mouseX, mouseY, prefersReduced],
  )

  const handlePointerLeave = useCallback(() => {
    mouseX.set(-gradientSize)
    mouseY.set(-gradientSize)
  }, [gradientSize, mouseX, mouseY])

  const borderBg = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientFrom}, ${gradientTo}, ${borderColor} 70%)`
  const spotBg = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 72%)`

  return (
    <motion.div
      className={`magic-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ...style,
        '--mc-surface': surfaceColor,
        '--mc-opacity': gradientOpacity,
        background: prefersReduced ? borderColor : borderBg,
      }}
    >
      <div aria-hidden="true" className="magic-card-inner-bg" />
      <motion.div
        aria-hidden="true"
        className="magic-card-glow"
        style={{ background: spotBg }}
      />
      <div className="magic-card-content">{children}</div>
    </motion.div>
  )
}
