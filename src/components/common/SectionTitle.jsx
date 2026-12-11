import React from 'react'
import Button from './Button'

const SectionTitle = ({ eyebrow, title, linkText, linkClass, linkHref, desc }) => {
    const lines = Array.isArray(title) ? title : [title]
    return (
        <div className="section-title">
            <div>
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h2>{lines.map((line, i) => <span key={i}>{line}</span>)}</h2>
                {desc && <p className="section-desc">{desc}</p>}
            </div>
            {linkText && <Button href={linkHref} className={linkClass}>{linkText}</Button>}
        </div>
    )
}

export default SectionTitle
