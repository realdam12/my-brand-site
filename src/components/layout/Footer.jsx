import React from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import './Footer.css'
const Footer=()=>{const {t,i18n}=useTranslation(); const groups=t('footer.groups',{returnObjects:true}); const ids=[['#about','#business','#sustain'],['#projects','https://www.nuflaat.com/kr/ko',null]];const toggleLang=()=>{const lang=i18n.language==='ko'?'en':'ko';i18n.changeLanguage(lang);localStorage.setItem('lang',lang);document.documentElement.lang=lang};return <footer className="footer" id="footer"><div className="inner"><div className="footer-top"><div className="brand"><Logo/><p>{t('footer.desc')}</p></div>{groups.map((group,i)=><div key={group.title} className="footer-group"><h2>{group.title}</h2><ul>{group.items.map((item,j)=><li key={item}>{ids[i][j]?<a href={ids[i][j]}>{item}</a>:<button type="button" onClick={toggleLang}>{item}</button>}</li>)}</ul></div>)}</div><div className="footer-bottom"><p>{t('footer.copy')}</p><p>{t('footer.concept')}</p></div></div></footer>}
export default Footer
