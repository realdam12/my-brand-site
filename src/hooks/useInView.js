import { useEffect, useRef, useState } from 'react'

const useInView = (threshold = 0.3, once = true) => {
    const ref = useRef(null)
    const [inView, setInView] = useState(false)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (!('IntersectionObserver' in window)) {
            setInView(true)
            return
        }
        const observer = new IntersectionObserver(([entry]) => {
            const visible = entry.isIntersecting && entry.intersectionRatio >= threshold
            setInView(visible)
            if (visible && once) observer.disconnect()
        }, { threshold })
        observer.observe(el)
        return () => observer.disconnect()
    }, [threshold, once])
    return [ref, inView]
}
export default useInView
