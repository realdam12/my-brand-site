import React from 'react'

const Button = ({ href, herf, className = '', children }) => {
    return (
        <a href={href ?? herf ?? '#'} className={`btn ${className}`}>{children}</a>
    )
}

export default Button
