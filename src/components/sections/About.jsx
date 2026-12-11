import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useInView from '../../hooks/useInView'
import './About.css'

const GAP = 200
const About = () => {
  const { t } = useTranslation()
  const title = t('about.button', { returnObjects: true })
  const desc = t('about.desc', { returnObjects: true })
  const stats = t('about.stats', { returnObjects: true })
  const [statsRef, inView] = useInView(0.3)
  return (
    <section className="section about" id="about">
      <div className="inner">
        <div className="top">
          <div className="heading">
            <SectionTitle eyebrow={t('about.title')} title={title} />
          </div>
          <div className="desc">
            <h3>{t('about.subtitle')}</h3>
            <div className="desc-text">
              {desc.map((line, index) => <p key={index}>{line}</p>)}
            </div>
            <a href="#projects" className="btn about-link">
              {t('about.cta')} <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <ul className={inView ? 'stats in-view' : 'stats'} ref={statsRef}>
          {stats.map((item, index) => (
            <li key={item.label} className="reveal" style={{ '--delay': `${index * GAP}ms` }}>
              <span className="num">{String(item.num).padStart(2, '0')}</span>
              <span className="label">{item.label}</span>
              <span className="arrow" aria-hidden="true">→</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
export default About
