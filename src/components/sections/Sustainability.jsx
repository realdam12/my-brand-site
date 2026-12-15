import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Sustainability.css'
const slides = ['/images/nuf-campaign-1.jpg','/images/nuf-campaign-2.jpg','/images/nuf-campaign-3.jpg','/images/nuf-discover-2.jpg']
const track = [...slides,...slides]
const SLIDE_W = 675
const DELAY = 4000
const getOffset = (index,current) => { const n=track.length; let offset=(index-current+n)%n; if(offset>n/2) offset-=n; return offset }
const Sustainability = () => {
    const { t }=useTranslation()
    const titles=t('sustain.items',{returnObjects:true})
    const [current,setCurrent]=useState(1)
    const [isPlaying,setIsPlaying]=useState(true)
    const goNext=()=>setCurrent(p=>(p+1)%track.length)
    const goPrev=()=>setCurrent(p=>(p-1+track.length)%track.length)
    const goTo=index=>{const other=index+slides.length; setCurrent(Math.abs(getOffset(index,current))<=Math.abs(getOffset(other,current))?index:other)}
    useEffect(()=>{if(!isPlaying)return;const timer=setTimeout(()=>setCurrent(p=>(p+1)%track.length),DELAY);return()=>clearTimeout(timer)},[isPlaying,current])
    return <section className="section sustain" id="sustain"><div className="inner"><SectionTitle eyebrow={t('sustain.eyebrow')} title={t('sustain.title')} /><p className="campaign-desc">{t('sustain.desc')}</p><div className="slider"><ul className="slides">{track.map((img,index)=>{const offset=getOffset(index,current);return <li key={index} className={offset===0?'active':''} aria-hidden={Math.abs(offset)>1} style={{transform:`translate(${offset*SLIDE_W}px,${offset===0?0:120}px)`,opacity:Math.abs(offset)>2?0:1,transition:Math.abs(offset)>2?'none':undefined}}><img src={img} alt={titles[index%slides.length]}/></li>})}</ul><button type="button" className="nav prev" onClick={goPrev} aria-label={t('common.prev')}>‹</button><button type="button" className="nav next" onClick={goNext} aria-label={t('common.next')}>›</button><div className="pagenation">{slides.map((_,i)=><button key={i} type="button" className={`dot${i===current%slides.length?' active':''}`} onClick={()=>goTo(i)} aria-label={t('sustain.goTo',{num:i+1})} aria-current={i===current%slides.length?'true':undefined}/>)}<button type="button" className="pause" onClick={()=>setIsPlaying(p=>!p)} aria-label={t(isPlaying?'common.pause':'common.play')}>{isPlaying?'❚❚':'▶'}</button></div></div></div></section>
}
export default Sustainability
