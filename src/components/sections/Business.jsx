import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Business.css'

const images = [
    '/images/nuf-collection-1.jpg',
    '/images/nuf-collection-2.jpg',
    '/images/nuf-collection-3.jpg',
    '/images/nuf-collection-4.jpg'
]

const Business = () => {
    const { t } = useTranslation()
    const items = t('business.items', { returnObjects: true })
    const [activeIndex, setActiveIndex] = useState(null)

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
                <ul className={`cards${activeIndex !== null ? ' has-active' : ''}`} id="collection-cards" onMouseLeave={() => setActiveIndex(null)}>
                    {images.map((img, index) => (
                        <li key={img}
                            className={index === activeIndex ? 'active' : ''}
                            onMouseLeave={() => setActiveIndex(prev => prev === index ? null : prev)}>
                            <button type="button" className="card-button"
                                id={`collection-item-${index + 1}`}
                                onMouseEnter={() => setActiveIndex(index)}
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
