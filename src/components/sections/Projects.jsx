import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'
import './Projects.css'
const images=['/images/nuf-edit-1.jpg','/images/nuf-edit-2.jpg']
const Projects=()=>{
 const {t}=useTranslation(); const items=t('projects.items',{returnObjects:true}); const [ref,inView]=useInView(.15)
 return <section className="section projects" id="projects"><div className="inner"><SectionTitle eyebrow={t('projects.eyebrow')} title={t('projects.title')}/><div ref={ref} className={`edits${inView?' in-view':''}`}>{items.map((item,i)=><article className={`edit edit-${i+1} reveal`} key={item.meta} style={{'--delay':`${i*120}ms`}}><img src={images[i]} alt={item.name}/><div className="edit-text"><p className="eyebrow">{item.meta}</p><h3>{item.title}</h3><p className="edit-desc">{item.desc}</p><Button href="#news">{item.button}<span aria-hidden="true">→</span></Button></div></article>)}</div></div></section>
}
export default Projects
