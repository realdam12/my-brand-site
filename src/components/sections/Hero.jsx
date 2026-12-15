import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Hero.css'
const images = ['/images/nuf-hero-1.jpg', '/images/nuf-hero-2.jpg', '/images/nuf-hero-3.jpg']
const DELAY = 5000
const Hero = () => {
    const { t } = useTranslation()
    const slides = t('hero.slides', { returnObjects: true })
    const [current, setCurrent] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)
    const [videoFailed, setVideoFailed] = useState(false)
    const [videoReady, setVideoReady] = useState(false)
    const goNext = () => setCurrent(p => (p + 1) % slides.length)
    const goPrev = () => setCurrent(p => (p - 1 + slides.length) % slides.length)
    useEffect(() => { if (!isPlaying) return; const timer = setTimeout(() => setCurrent(p => (p + 1) % slides.length), DELAY); return () => clearTimeout(timer) }, [isPlaying, current, slides.length])
    const slide = slides[current]
    return <section className="hero" id="home">
        {images.map((img, i) => <div key={img} className={`bg${i === current ? ' active' : ''}`} style={{ backgroundImage: `url(${img})` }}>{i === 0 && current === 0 && !videoFailed && <video className={`bg-video${videoReady ? ' ready' : ''}`} src="/images/Main_PC.mp4" autoPlay muted loop playsInline onCanPlay={() => setVideoReady(true)} onError={() => { setVideoFailed(true); setVideoReady(false) }} />}</div>)}
        <div className="inner"><div className="text" key={current}><p className="eyebrow">{slide.eyebrow}</p><h1>{slide.title.map((line, i) => <span key={i}>{line}</span>)}</h1><p className="desc">{slide.desc}</p><p className="small">{slide.small}</p><a className="hero-link" href="#business"><span>{slide.button}</span><span className="arrow" aria-hidden="true">→</span></a></div>
            <div className="controls"><p className="count"><strong>{String(current + 1).padStart(2, '0')}</strong> / <span>{String(slides.length).padStart(2, '0')}</span></p><div className="bar"><span key={`${current}-${isPlaying}`} className={isPlaying ? 'fill' : 'fill paused'} style={{ animationDuration: `${DELAY}ms` }} /></div><div className="buttons"><button type="button" onClick={() => setIsPlaying(p => !p)} aria-label={t(isPlaying ? 'common.pause' : 'common.play')}><svg viewBox="0 0 24 24" aria-hidden="true">{isPlaying ? <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="3" /> : <path d="M9 5l12 7-12 7z" fill="currentColor" />}</svg></button><button type="button" onClick={goPrev} aria-label={t('common.prev')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button><button type="button" onClick={goNext} aria-label={t('common.next')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button></div></div></div>
    </section>
}
export default Hero
