import { useEffect, useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

const chapters = [
  { id: 'hero', label: 'Intro' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function BookPageIndicator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = 0
      chapters.forEach((chapter, i) => {
        const el = document.getElementById(chapter.id)
        if (!el) return
        const docTop = el.getBoundingClientRect().top + window.scrollY
        if (docTop <= marker) {
          current = i
        }
      })
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = chapters.length - 1
      }
      setIndex(current)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const goTo = (nextIndex) => {
    const bounded = Math.max(0, Math.min(chapters.length - 1, nextIndex))
    const el = document.getElementById(chapters[bounded].id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const chapter = chapters[index]

  return (
    <aside className="book-indicator" aria-label="Portfolio page navigation">
      <button
        type="button"
        className="book-ind-btn"
        onClick={() => goTo(index - 1)}
        disabled={index === 0}
        aria-label="Previous section"
      >
        <FiChevronUp aria-hidden="true" />
      </button>

      <div className="book-ind-label" aria-live="polite">
        <strong>
          {index + 1} / {chapters.length}
        </strong>
        <span>{chapter.label}</span>
      </div>

      <button
        type="button"
        className="book-ind-btn"
        onClick={() => goTo(index + 1)}
        disabled={index === chapters.length - 1}
        aria-label="Next section"
      >
        <FiChevronDown aria-hidden="true" />
      </button>
    </aside>
  )
}
