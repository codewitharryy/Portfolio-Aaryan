import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/projects'
import About from './components/About'
import Experience from './components/Experience'
import Contact from './components/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const page = useRef(null)

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-intro]', {
        y: 28, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out',
      })
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 35,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 95%', once: true },
        })
      })

      const portrait = page.current.querySelector('.portrait-orbit')
      gsap.to(portrait, {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
    }, page)
    return () => motion.revert()
  }, [])

  return (
    <div ref={page}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
