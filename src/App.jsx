import React, { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Business from './components/sections/Business'
import Sustainability from './components/sections/Sustainability'
import Projects from './components/sections/Projects'
import Recruit from './components/sections/Recruit'
import News from './components/sections/News'
function App() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const lenis = new Lenis({ duration: 1.2, autoRaf: true })
        return () => lenis.destroy()
    }, [])
    useEffect(() => {
        const selector = '.btn:not(.sm), .hero-link'
        const onPointer = event => {
            if (event.pointerType === 'touch') return
            const button = event.target.closest?.(selector)
            if (!button || button.contains(event.relatedTarget)) return
            const rect = button.getBoundingClientRect()
            button.style.setProperty('--hover-x', `${event.clientX - rect.left}px`)
            button.style.setProperty('--hover-y', `${event.clientY - rect.top}px`)
        }
        document.addEventListener('pointerover', onPointer)
        return () => {
            document.removeEventListener('pointerover', onPointer)
        }
    }, [])
    return <><Header /><main><Hero /><About /><Business /><Sustainability /><Projects /><Recruit /><News /></main><Footer /></>
}
export default App
