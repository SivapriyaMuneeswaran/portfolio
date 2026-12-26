import { useState } from 'react'
import Opening from './components/Opening'
import SelectionSection from './components/SelectionSection'
import ChoiceSection from './components/ChoiceSection'
import CropSection from './components/CropSection'
import InvoicingSection from './components/InvoicingSection'
import IndexSection from './components/IndexSection'
import RoleSection from './components/RoleSection'
import ShortlistSection from './components/ShortlistSection'
import EnquirySection from './components/EnquirySection'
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
    <>
      <a href="#work" className="skip-link">
        Skip to selected work
      </a>
      <main>
        <Opening />
        <div className="ts-flow">
          <SelectionSection />
          <ChoiceSection />
          <CropSection />
          <InvoicingSection />
          <IndexSection
            shortlistIds={shortlistIds}
            onToggleShortlist={toggleShortlist}
          />
          <RoleSection />
          <ShortlistSection
            shortlistIds={shortlistIds}
            onToggleShortlist={toggleShortlist}
            onClearShortlist={clearShortlist}
          />
          <EnquirySection shortlistIds={shortlistIds} />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
