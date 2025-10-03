import React from 'react'
import { colors, radii } from '../../constants/colors'

export default function Button({ children, onClick, variant = 'primary', type = 'button', style = {}, disabled = false }) {
  const background = variant === 'danger' ? '#FF0000' : '#5E5BFF'
  const cursor = disabled ? 'not-allowed' : 'pointer'
  const opacity = disabled ? 0.6 : 1
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      style={{
        background,
        color: colors.buttonPrimaryText,
        border: `1px solid ${background}`,
        borderRadius: 5,
        padding: '10px 15px',
        fontSize: 14,
        cursor,
        opacity,
        boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
        ...style
      }}
    >
      {children}
    </button>
  )
}


