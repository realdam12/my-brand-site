import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Business.css'

const images = [
    '/images/11_640x640.jpg',
    '/images/10_640x640.jpg',
    '/images/15_640x640.jpg',
    '/images/07_640x640.jpg'
]

const Business = () => {
    const { t } = useTranslation()
    const items = t('business.items', { returnObjects: true })
    const [activeIndex, setActiveIndex] = useState(null)
    const cardsRef = useRef(null)
    const pointerType = useRef('')

    useEffect(() => {
        if (activeIndex === null) return
        const closeOutside = event => {
            if (!cardsRef.current?.contains(event.target)) setActiveIndex(null)
        }
        document.addEventListener('pointerdown', closeOutside)
        return () => document.removeEventListener('pointerdown', closeOutside)
    }, [activeIndex])

    const handleClick = (event, index) => {
        const type = event.nativeEvent.pointerType || pointerType.current
        pointerType.current = ''
        if (type === 'touch' || type === 'pen' || event.detail === 0) {
            setActiveIndex(prev => prev === index ? null : index)
        }
    }

    return (
        <section className="section business" id="business">
            <div className="inner" id="collection">
                <SectionTitle
                    eyebrow={t('business.eyebrow')}
                    title={t('business.title')}
                    desc={t('business.desc')}
                    linkText={t('business.link')}
                    linkClass="sm"
                    linkHref="#collection-cards"
                />
                <ul className={`cards${activeIndex !== null ? ' has-active' : ''}`} id="collection-cards" ref={cardsRef} onPointerLeave={event => { if (event.pointerType === 'mouse') setActiveIndex(null) }}>
                    {images.map((img, index) => (
                        <li key={img}
                            className={index === activeIndex ? 'active' : ''}
                            onPointerLeave={event => { if (event.pointerType === 'mouse') setActiveIndex(prev => prev === index ? null : prev) }}>
                            <button type="button" className="card-button"
                                id={`collection-item-${index + 1}`}
                                onPointerEnter={event => { if (event.pointerType === 'mouse') setActiveIndex(index) }}
                                onPointerDown={event => { pointerType.current = event.pointerType }}
                                onPointerCancel={() => { pointerType.current = '' }}
                                onClick={event => handleClick(event, index)}
                                onFocus={(event) => {
                                    if (event.currentTarget.matches(':focus-visible')) {
                                        setActiveIndex(index)
                                    }
                                }}
                                onBlur={() => setActiveIndex(prev => prev === index ? null : prev)}
                                aria-pressed={index === activeIndex}>
                                <div className="image-wrap">
                                    <img src={img} alt="" loading="lazy" />
                                </div>
                                <div className="card-text">
                                    <div>
                                        <h3>{items[index]?.name}</h3>
                                        <p className="desc">{items[index]?.desc}</p>
                                    </div>
                                    <span className="arrow" aria-hidden="true">→</span>
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
                <div className="collection-bottom">
                    <span>{t('business.range')}</span>
                    <a href="https://www.nuflaat.com/kr/ko" target="_blank" rel="noreferrer">{t('business.detail')}</a>
                </div>
            </div>
        </section>
    )
}

export default Business
