import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import './Header.css'

const menuIds = ['about', 'business', 'sustain', 'projects']
const tabletQuery = '(max-width: 1024px)'

const Header = () => {
    const { t, i18n } = useTranslation()
    const menus = t('header.menus', { returnObjects: true })
    const [isScrolled, setIsScrolled] = useState(false)
    const [activeId, setActiveId] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
    const headerRef = useRef(null)
    const menuRef = useRef(null)
    const toggleRef = useRef(null)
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
            if (!window.matchMedia(tabletQuery).matches) setMenuOpen(false)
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
        const html = document.documentElement
        html.classList.add('menu-open')

        const closeOutside = event => {
            if (!headerRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) {
                setMenuOpen(false)
            }
        }
        const onKey = event => {
            if (event.key === 'Escape') {
                setMenuOpen(false)
                toggleRef.current?.focus()
            }
            if (event.key === 'Tab') {
                const focusable = [headerRef.current, menuRef.current]
                    .flatMap(el => [...(el?.querySelectorAll('a[href], button:not([disabled])') || [])])
                    .filter(el => el.getClientRects().length > 0)
                const first = focusable[0]
                const last = focusable.at(-1)
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault()
                    last?.focus()
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault()
                    first?.focus()
                }
            }
        }
        document.addEventListener('pointerdown', closeOutside)
        document.addEventListener('keydown', onKey)
        return () => {
            html.classList.remove('menu-open')
            document.removeEventListener('pointerdown', closeOutside)
            document.removeEventListener('keydown', onKey)
        }
    }, [menuOpen])

    const closeMenu = () => setMenuOpen(false)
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
    const langButtons = (
        <div className="lang">
            <button type="button" className={i18n.language === 'ko' ? 'active' : ''} aria-pressed={i18n.language === 'ko'} onClick={() => changeLang('ko')}>KR</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={i18n.language === 'en' ? 'active' : ''} aria-pressed={i18n.language === 'en'} onClick={() => changeLang('en')}>EN</button>
        </div>
    )
    const renderMenus = mobile => menus.map((menu, index) => {
        const id = menuIds[index]
        return (
            <li key={id} className={activeId === id ? 'active' : ''} style={mobile ? { '--i': index } : undefined}>
                <a href={`#${id}`} aria-current={activeId === id ? 'location' : undefined} onClick={() => { setActiveId(id); closeMenu() }}>
                    {menu}
                    {mobile && <span className="arrow" aria-hidden="true">→</span>}
                </a>
            </li>
        )
    })

    return (
        <>
            <header
                ref={headerRef}
                className={`header${isScrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
                data-lenis-prevent={menuOpen ? '' : undefined}
            >
                <div className="inner">
                    <div className="header-brand" onClick={closeMenu}><Logo /></div>
                    <nav className="desktop-nav" id="main-navigation" aria-label={t('header.navigation')}>
                        <ul className="gnb">{renderMenus(false)}</ul>
                    </nav>
                    <div className="header-actions">
                        {langButtons}
                        <button
                            ref={toggleRef}
                            type="button"
                            className="menu-toggle"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            aria-label={t(menuOpen ? 'header.closeMenu' : 'header.openMenu')}
                            onClick={() => setMenuOpen(open => !open)}
                        >
                            <span /><span /><span />
                        </button>
                    </div>
                </div>
            </header>

            <nav
                ref={menuRef}
                id="mobile-navigation"
                className="m-menu"
                aria-label={t('header.navigation')}
                hidden={!menuOpen}
                data-lenis-prevent
            >
                <ul className="m-gnb">{renderMenus(true)}</ul>
                <div className="m-bottom">
                    {langButtons}
                    <small>{t('footer.copy')}</small>
                </div>
            </nav>
        </>
    )
}

export default Header
