import React from 'react'
import { useTranslation } from 'react-i18next'
import './Recruit.css'
const Recruit=()=>{const {t}=useTranslation();return <section className="section recruit" id="contact"><div className="inner"><p className="eyebrow">{t('recruit.eyebrow')}</p><h2>{t('recruit.title')}</h2><p className="desc">{t('recruit.desc')}</p><a href="https://www.nuflaat.com/kr/ko" target="_blank" rel="noreferrer">{t('recruit.careers')}</a></div></section>}
export default Recruit
