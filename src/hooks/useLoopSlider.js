import { useCallback, useState } from 'react'

const useLoopSlider = (total, initial = 0) => {
    const [current, setCurrent] = useState(initial)
    const goNext = useCallback(() => setCurrent(prev => (prev + 1) % total), [total])
    const goPrev = useCallback(() => setCurrent(prev => (prev - 1 + total) % total), [total])
    const getOffset = (index) => {
        let offset = (index - current + total) % total
        if (offset > total / 2) offset -= total
        return offset
    }
    return { current, setCurrent, getOffset, goNext, goPrev }
}
export default useLoopSlider
