import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

// Adapted from Magic UI BlurFade (https://magicui.design/r/blur-fade.json)
export function BlurFade({
  children,
  className = '',
  style,
  duration = 0.36,
  delay = 0,
  offset = 8,
  direction = 'up',
  inView = false,
  blur = '3px',
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const inViewResult = useInView(ref, {
    once: true,
    amount: 'some',
    margin: '0px 0px 120px 0px',
  })
  const isVisible = prefersReduced || !inView || inViewResult

  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y'
  const sign = direction === 'right' || direction === 'down' ? -offset : offset

  const variants = {
    hidden: prefersReduced
      ? { opacity: 1 }
      : {
          [axis]: sign,
          opacity: 0,
          filter: `blur(${blur})`,
        },
    visible: {
      [axis]: 0,
      opacity: 1,
      filter: 'blur(0px)',
    },
  }

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? 'visible' : 'hidden'}
      animate={isVisible ? 'visible' : 'hidden'}
      variants={variants}
      transition={
        prefersReduced
          ? { duration: 0 }
          : {
              delay,
              duration,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
