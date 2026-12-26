import { motion, useScroll, useSpring } from 'framer-motion'

// Adapted from Magic UI ScrollProgress (https://magicui.design/r/scroll-progress.json)
export function ScrollProgress({ className = '' }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className={`magic-scroll-progress ${className}`.trim()}
      style={{ scaleX }}
    />
  )
}
