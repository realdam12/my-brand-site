
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Hero.css'

const images = [
  '/images/Main_PC.mp4',
  '/images/25_1920x983.png',
  '/images/27_1920x983.png'
]

const DELAY = 19000

const Hero = () => {
  const { t } = useTranslation()
  const slides = t('hero.slides', { returnObjects: true })

  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const goNext = () =>
    setCurrent((prev) => (prev + 1) % slides.length)

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, DELAY)

    return () => clearInterval(timer)
  }, [isPlaying, current, slides.length])

  const slide = slides[current]

  return (
    <section className="hero">

      {images.map((img, index) => (
        <div
          key={img}
          className={index === current ? 'bg active' : 'bg'}
          style={
            img.endsWith('.mp4')
              ? undefined
              : { backgroundImage: `url(${img})` }
          }
        >
          {img.endsWith('.mp4') && index === current && (
            <video
              src={img}
              autoPlay
              muted
              loop
              playsInline
              className="bg-video"
            />
          )}
        </div>
      ))}

      <div className="inner">
        <div className="text" key={current}>
          <p className="eyebrow">{slide.eyebrow}</p>

          <h1>
            {slide.title[0]}
            <br />
            {slide.title[1]}
          </h1>

          <p className="desc">{slide.desc}</p>

          <p className="small">{slide.small}</p>

          <a href="#collection" className="hero-link">
            <span>{slide.button}</span>
            <span className="arrow">→</span>
          </a>
        </div>

        <div className="controls">
          <p className="count">
            <strong>
              {String(current + 1).padStart(2, '0')}
            </strong>
            {' / '}
            <span>
              {String(slides.length).padStart(2, '0')}
            </span>
          </p>

          <div className="bar">
            <span
              key={current}
              className={isPlaying ? 'fill' : 'fill paused'}
              style={{ animationDuration: `${DELAY}ms` }}
            />
          </div>

          <div className="buttons">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={
                isPlaying ? t('common.pause') : t('common.play')
              }
            >
              {isPlaying ? '❚❚' : '▶'}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label={t('common.prev')}
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={t('common.next')}
            >
              ›
            </button>
          </div>

          
        </div>
      </div>
    </section>
  )
}

export default Hero
