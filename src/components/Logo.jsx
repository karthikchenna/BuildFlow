import React from 'react'
import logo from '../assets/logo.png'

export default function Logo({ className = 'h-9 w-auto', alt = 'BuildFlow Agency' }) {
  return (
    <img
      src={logo}
      alt={alt}
      className={`${className} object-contain`}
      style={{ imageRendering: 'auto' }}
    />
  )
}