import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './News.css'

const images = ['/images/10_Discover_01.jpg','/images/13_640x640.jpg','/images/18_640x640.jpg','/images/16_640x640.jpg','/images/09_640x640.jpg','/images/14_640x640.jpg']

const News = () => {
    const { t } = useTranslation()
    const items = t('news.items', { returnObjects: true })
    const listRef = useRef(null)
    const move = direction => {
        const list = listRef.current
        if (!list) return
        const gap = parseFloat(getComputedStyle(list).gap) || 0
        const step = (list.firstElementChild?.offsetWidth || 0) + gap
        const max = list.scrollWidth - list.clientWidth
        const position = direction > 0 && list.scrollLeft >= max - 2 ? 0
            : direction < 0 && list.scrollLeft <= 2 ? max
            : Math.max(0, Math.min(max, list.scrollLeft + direction * step))
        list.scrollTo({ left: position, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
    return <section className="section news" id="news">
        <div className="inner">
            <SectionTitle eyebrow={t('news.eyebrow')} title={t('news.title')} />
            <ul ref={listRef} className="discover-cards" aria-label={t('news.title')}>
                {items.map((item, i) => <li key={item.name}><a href="https://www.nuflaat.com/kr/ko" target="_blank" rel="noreferrer">
                    <div className="discover-image"><img src={images[i]} alt={item.name} loading="lazy" /><span className="discover-overlay" aria-hidden="true"><span>→</span></span></div>
                    <div className="discover-text"><div><h3>{item.name}</h3><p>{item.desc}</p></div><span aria-hidden="true">→</span></div>
                </a></li>)}
            </ul>
            <div className="arrows">
                <button type="button" onClick={() => move(-1)} aria-label={t('common.prev')}>←</button>
                <button type="button" onClick={() => move(1)} aria-label={t('common.next')}>→</button>
            </div>
        </div>
    </section>
}
export default News
