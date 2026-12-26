import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ScrollProgress } from './components/magicui/ScrollProgress'
import Navbar from './components/Navbar'
import BookPage from './components/BookPage'
import BookPageIndicator from './components/BookPageIndicator'
import HeroBento from './components/HeroBento'
import ProjectsBento from './components/ProjectsBento'
import SkillsBento from './components/SkillsBento'
import ExperienceSection from './components/ExperienceSection'
import ContactBento from './components/ContactBento'
import Footer from './components/Footer'

function App() {
  const [shortlistIds, setShortlistIds] = useState(['air-quality'])

  const toggleShortlist = (id) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const clearShortlist = () => setShortlistIds([])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <a href="#projects" className="skip-link">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <BookPage pageNumber={1} totalPages={5}>
          <HeroBento />
        </BookPage>
        <BookPage pageNumber={2} totalPages={5}>
          <ProjectsBento
            shortlistIds={shortlistIds}
            onToggleShortlist={toggleShortlist}
          />
        </BookPage>
        <BookPage pageNumber={3} totalPages={5}>
          <SkillsBento />
        </BookPage>
        <BookPage pageNumber={4} totalPages={5}>
          <ExperienceSection />
        </BookPage>
        <BookPage pageNumber={5} totalPages={5}>
          <ContactBento
            shortlistIds={shortlistIds}
            onToggleShortlist={toggleShortlist}
            onClearShortlist={clearShortlist}
          />
        </BookPage>
      </main>
      <Footer />
      <BookPageIndicator />
    </MotionConfig>
  )
}

export default App
