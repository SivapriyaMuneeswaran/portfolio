import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function BookPage({ children, pageNumber = 1, totalPages = 5, className = '' }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  })

  // Page enters folded subtly backward, settles completely flat while reading,
  // then softly lifts back as the reader flips onward to the next chapter.
  const rotateX = useTransform(smooth, [0, 0.24, 0.78, 1], [6, 0, 0, -4])
  const scale = useTransform(smooth, [0, 0.24, 0.82, 1], [0.97, 1, 1, 0.985])
  const y = useTransform(smooth, [0, 0.24, 0.82, 1], [24, 0, 0, -14])
  // Ensure the page never stays stuck semi-shaded at bottom, and keep leaf crisp while reading
  const shadeOpacity = useTransform(smooth, [0, 0.22, 0.8, 1], [0.12, 0, 0, 0.08])

  if (prefersReduced) {
    return (
      <div className={`book-page-wrap ${className}`.trim()}>
        {children}
      </div>
    )
  }

  return (
    <div ref={ref} className={`book-page-stage ${className}`.trim()}>
      <motion.div
        className="book-page-leaf"
        style={{
          rotateX: pageNumber === 1 ? 0 : rotateX,
          scale: pageNumber === 1 ? 1 : scale,
          y: pageNumber === 1 ? 0 : y,
          transformPerspective: 1600,
          transformOrigin: 'center top',
        }}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="book-page-shade"
          style={{ opacity: pageNumber === totalPages ? 0 : shadeOpacity }}
        />
      </motion.div>
    </div>
  )
}
