import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './News.css'
const images=['/images/nuf-collection-4.jpg','/images/nuf-discover-2.jpg','/images/nuf-discover-3.jpg','/images/nuf-discover-4.jpg','/images/nuf-discover-5.jpg']
const News=()=>{const {t}=useTranslation(); const items=t('news.items',{returnObjects:true});return <section className="section news" id="news"><div className="inner"><SectionTitle eyebrow={t('news.eyebrow')} title={t('news.title')}/><ul className="discover-cards">{items.map((item,i)=><li key={item.name}><a href="https://www.nuflaat.com/kr/ko" target="_blank" rel="noreferrer"><div className="discover-image"><img src={images[i]} alt={item.name}/></div><div className="discover-text"><div><h3>{item.name}</h3><p>{item.desc}</p></div><span aria-hidden="true">→</span></div></a></li>)}</ul></div></section>}
export default News
