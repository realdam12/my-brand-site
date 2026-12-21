import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Sustainability.css'
import useLoopSlider from '../../hooks/useLoopSlider'
import useInView from '../../hooks/useInView'
const slides = ['/images/01_1920x1920.png','/images/02_1920x1920.png','/images/03_1920x1920.png','/images/30_1080x1080.png']
const track = [...slides,...slides]
const DELAY = 4000
const Sustainability = () => {
    const { t }=useTranslation()
    const titles=t('sustain.items',{returnObjects:true})
    const {current,setCurrent,goNext,goPrev,getOffset}=useLoopSlider(track.length,1)
    const [sliderRef,inView]=useInView(0.3,false)
    const [isPlaying,setIsPlaying]=useState(true)
    const goTo=index=>{const other=index+slides.length; setCurrent(Math.abs(getOffset(index))<=Math.abs(getOffset(other))?index:other)}
    useEffect(()=>{if(!isPlaying || !inView)return;const timer=setTimeout(goNext,DELAY);return()=>clearTimeout(timer)},[isPlaying,inView,current,goNext])
    return <section className="section sustain" id="sustain"><div className="inner"><SectionTitle eyebrow={t('sustain.eyebrow')} title={t('sustain.title')} /><p className="campaign-desc">{t('sustain.desc')}</p><div className="slider" ref={sliderRef}><ul className="slides">{track.map((img,index)=>{const offset=getOffset(index);return <li key={index} className={offset===0?'active':''} aria-hidden={Math.abs(offset)>1} style={{'--offset':offset,opacity:Math.abs(offset)>2?0:1,transition:Math.abs(offset)>2?'none':undefined}}><img src={img} alt={titles[index%slides.length]}/></li>})}</ul><button type="button" className="nav prev" onClick={goPrev} aria-label={t('common.prev')}>‹</button><button type="button" className="nav next" onClick={goNext} aria-label={t('common.next')}>›</button><div className="pagination">{slides.map((_,i)=><button key={i} type="button" className={`dot${i===current%slides.length?' active':''}`} onClick={()=>goTo(i)} aria-label={t('sustain.goTo',{num:i+1})} aria-current={i===current%slides.length?'true':undefined}/>)}<button type="button" className="pause" onClick={()=>setIsPlaying(p=>!p)} aria-label={t(isPlaying?'common.pause':'common.play')}>{isPlaying?'❚❚':'▶'}</button></div></div></div></section>
}
export default Sustainability
