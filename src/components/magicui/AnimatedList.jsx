import { motion, useReducedMotion } from 'framer-motion'

// Adapted from Magic UI AnimatedList (https://magicui.design/r/animated-list.json)
export function AnimatedListItem({ children, index = 0, className = '' }) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : {
              type: 'spring',
              stiffness: 340,
              damping: 30,
              delay: index * 0.06,
            }
      }
    >
      {children}
    </motion.div>
  )
}
