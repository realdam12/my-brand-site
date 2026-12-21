import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import './Header.css'

const menuIds = ['about', 'business', 'sustain', 'projects']
const Header = () => {
    const { t, i18n } = useTranslation()
    const menus = t('header.menus', { returnObjects: true })
    const [isScrolled, setIsScrolled] = useState(false)
    const [activeId, setActiveId] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
    const headerRef = useRef(null)
    const timer = useRef(null)
    useEffect(() => {
        const onScroll = () => {
            const hero = document.querySelector('.hero')
            const headerHeight = parseFloat(getComputedStyle(headerRef.current).getPropertyValue('--header-height')) || 100
            setIsScrolled(window.scrollY >= (hero?.offsetHeight ?? 0) - headerHeight)
            const sections = menuIds.map(id => document.getElementById(id)).filter(Boolean)
            const current = sections.filter(section => section.getBoundingClientRect().top <= headerHeight + 30).at(-1)
            setActiveId(current?.id || '')
        }
        const onResize = () => {
            onScroll()
            if (window.innerWidth > 1200) setMenuOpen(false)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onResize)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onResize)
            clearTimeout(timer.current)
            document.documentElement.classList.remove('lang-fade')
        }
    }, [])
    useEffect(() => {
        if (!menuOpen) return
        const closeOutside = e => { if (!headerRef.current?.contains(e.target)) setMenuOpen(false) }
        const onKey = e => { if (e.key === 'Escape') setMenuOpen(false) }
        document.addEventListener('pointerdown', closeOutside)
        document.addEventListener('keydown', onKey)
        return () => { document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', onKey) }
    }, [menuOpen])
    const changeLang = lang => {
        if (lang === i18n.language) return
        clearTimeout(timer.current)
        document.documentElement.classList.add('lang-fade')
        timer.current = setTimeout(() => {
            i18n.changeLanguage(lang)
            localStorage.setItem('lang', lang)
            document.documentElement.lang = lang
            document.documentElement.classList.remove('lang-fade')
        }, 250)
    }
    return <header ref={headerRef} className={`header${isScrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <div className="inner">
            <Logo />
            <nav id="main-navigation" aria-label={t('header.navigation')}>
                <ul className="gnb">{menus.map((menu, index) => <li key={menuIds[index]} className={activeId === menuIds[index] ? 'active' : ''}>
                    <a href={`#${menuIds[index]}`} aria-current={activeId === menuIds[index] ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{menu}</a>
                </li>)}</ul>
            </nav>
            <div className="header-actions">
                <div className="lang"><button type="button" className={i18n.language === 'ko' ? 'active' : ''} onClick={() => changeLang('ko')}>KR</button><span>/</span><button type="button" className={i18n.language === 'en' ? 'active' : ''} onClick={() => changeLang('en')}>EN</button></div>
                <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={t(menuOpen ? 'header.closeMenu' : 'header.openMenu')} onClick={() => setMenuOpen(open => !open)}><span/><span/><span/></button>
            </div>
        </div>
    </header>
}
export default Header
