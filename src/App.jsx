import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CaseStudyPage from './components/CaseStudyPage.jsx'

// No router: /work/<slug> renders a case study, every other path the home page.
const caseSlug = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]

// Depth ruler: 1px line with a tick every 24px, a longer one every 96px.
function DepthRuler() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-6 z-40 hidden w-3 text-line md:block"
    >
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id="depth-ticks" width="12" height="96" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="12" height="1" fill="currentColor" />
            <rect x="0" y="24" width="6" height="1" fill="currentColor" />
            <rect x="0" y="48" width="6" height="1" fill="currentColor" />
            <rect x="0" y="72" width="6" height="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#depth-ticks)" />
        <rect x="0" y="0" width="1" height="100%" fill="currentColor" />
      </svg>
    </div>
  )
}

export default function App() {
  return (
    <>
      <DepthRuler />
      <Navbar />
      {caseSlug ? (
        <CaseStudyPage slug={decodeURIComponent(caseSlug)} />
      ) : (
        <main>
          <Hero />
          <Work />
          <Services />
          <Process />
          <About />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  )
}
