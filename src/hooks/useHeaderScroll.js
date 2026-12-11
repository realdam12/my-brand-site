import { useEffect } from 'react'

const useHeaderScroll = () => {
    useEffect(() => {
        const header = document.querySelector('.header')
        const hero = document.querySelector('.hero')
        if (!header || !hero) return
        const initialHeight = header.offsetHeight
        const onScroll = () => {
            header.classList.toggle('scrolled', hero.getBoundingClientRect().bottom <= initialHeight)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            header.classList.remove('scrolled')
        }
    }, [])
}
export default useHeaderScroll
