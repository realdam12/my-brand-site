import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import './Header.css'
const menuIds = ['about', 'business', 'sustain', 'projects']
const Header = () => {
    const { t, i18n } = useTranslation()
    const menus = t('header.menus', { returnObjects: true })
    const [isScrolled, setIsScrolled] = useState(false)
    const timer = useRef(null)
    useEffect(() => {
        const onScroll = () => {
            const hero = document.querySelector('.hero')
            setIsScrolled(window.scrollY >= (hero?.offsetHeight ?? 0) - 100)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); clearTimeout(timer.current); document.documentElement.classList.remove('lang-fade') }
    }, [])
    const changeLang = (lang) => {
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
    return <header className={isScrolled ? 'header scrolled' : 'header'}>
        <div className="inner"><Logo /><nav aria-label="Main navigation"><ul className="gnb">{menus.map((menu, i) => <li key={i}><a href={`#${menuIds[i]}`}>{menu}</a></li>)}</ul></nav>
        <div className="lang"><button type="button" className={i18n.language === 'ko' ? 'active' : ''} onClick={() => changeLang('ko')}>KR</button><span>/</span><button type="button" className={i18n.language === 'en' ? 'active' : ''} onClick={() => changeLang('en')}>EN</button></div></div>
    </header>
}
export default Header
