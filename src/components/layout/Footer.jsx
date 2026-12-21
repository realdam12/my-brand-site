import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import './Footer.css'

const Footer = () => {
    const { t, i18n } = useTranslation()
    const groups = t('footer.groups', { returnObjects: true })
    const sites = t('footer.familySites', { returnObjects: true })
    const ids = [['#about','#business','#sustain'],['#projects', t('footer.contactUrl'), null]]
    const [isOpen, setIsOpen] = useState(false)
    const [showTop, setShowTop] = useState(false)
    const familyRef = useRef(null)
    useEffect(() => {
        const onScroll = () => {
            const hero = document.querySelector('.hero')
            const header = document.querySelector('.header')
            setShowTop(window.scrollY > (hero?.offsetHeight || 0) - (header?.offsetHeight || 0))
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
    }, [])
    useEffect(() => {
        if (!isOpen) return
        const close = event => { if (!familyRef.current?.contains(event.target)) setIsOpen(false) }
        const onKey = event => { if (event.key === 'Escape') setIsOpen(false) }
        document.addEventListener('pointerdown', close)
        document.addEventListener('keydown', onKey)
        return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', onKey) }
    }, [isOpen])
    const toggleLang = () => {
        const lang = i18n.language === 'ko' ? 'en' : 'ko'
        i18n.changeLanguage(lang)
        localStorage.setItem('lang', lang)
        document.documentElement.lang = lang
    }
    return <footer className="footer" id="footer">
        <div className="inner">
            <div className="footer-top">
                <div className="brand"><Logo/><p>{t('footer.desc')}</p></div>
                {groups.map((group,i) => <div key={group.title} className="footer-group">
                    <h2>{group.title}</h2>
                    <ul>{group.items.map((item,j) => <li key={item}>{ids[i][j] ? <a href={ids[i][j]}>{item}</a> : <button type="button" onClick={toggleLang}>{item}</button>}</li>)}</ul>
                </div>)}
                <div className={`family${isOpen ? ' open' : ''}`} ref={familyRef}>
                    <button type="button" aria-expanded={isOpen} aria-controls="family-sites" onClick={() => setIsOpen(open => !open)}>FAMILY SITE <span aria-hidden="true">{isOpen ? '−' : '+'}</span></button>
                    <ul id="family-sites" hidden={!isOpen} data-lenis-prevent>{sites.map(site => <li key={site.name}><a href={site.url} target="_blank" rel="noreferrer">{site.name} ↗</a></li>)}</ul>
                </div>
            </div>
            <div className="footer-bottom"><p>{t('footer.copy')}</p><p>{t('footer.concept')}</p></div>
        </div>
        <button type="button" className={`top-btn${showTop ? ' show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label={t('footer.backToTop')} tabIndex={showTop ? 0 : -1}>↑<span>TOP</span></button>
    </footer>
}
export default Footer
