import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'
import './Projects.css'
const images = [
    { main: '/images/08_Editorial_01.png', hover: '/images/05_1920x1920.png' },
    { main: '/images/09_Editorial_02.png', hover: '/images/04_1920x1920.png' },
]

const ProjectRow = ({ item, index }) => {
    const [ref, inView] = useInView(0.2)
    return (
        <article ref={ref} className={`edit edit-${index + 1}${inView ? ' in-view' : ''}`}>
            <div className="edit-photo reveal fade" style={{ '--delay': '0.6s' }}>
                <img src={images[index].main} alt={item.name} loading="lazy" />
                <img className="edit-photo-hover" src={images[index].hover} alt="" aria-hidden="true" loading="lazy" />
            </div>
            <div className="edit-text">
                <p className="eyebrow reveal">{item.meta}</p>
                <h3 className="reveal" style={{ '--delay': '0.1s' }}>{item.title}</h3>
                <p className="edit-desc reveal" style={{ '--delay': '0.25s' }}>{item.desc}</p>
                <div className="reveal" style={{ '--delay': '0.4s' }}>
                    <Button href="#news">{item.button}<span aria-hidden="true">→</span></Button>
                </div>
            </div>
        </article>
    )
}

const Projects = () => {
    const { t } = useTranslation()
    const items = t('projects.items', { returnObjects: true })
    return <section className="section projects" id="projects">
        <div className="inner">
            <SectionTitle eyebrow={t('projects.eyebrow')} title={t('projects.title')} />
            <div className="edits">{items.map((item, index) => <ProjectRow key={item.meta} item={item} index={index} />)}</div>
        </div>
    </section>
}
export default Projects
