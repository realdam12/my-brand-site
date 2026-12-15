import React from 'react'
const Button = ({ href = '#', className = '', children, ...props }) => <a href={href} className={`btn ${className}`} {...props}>{children}</a>
export default Button
