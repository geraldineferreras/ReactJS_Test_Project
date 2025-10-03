import React from 'react'
import { colors, radii } from '../../constants/colors'

export default function TextInput({ label, type = 'text', value, onChange, placeholder, rightAdornment, error }) {
  return (
    <div style={{ width: 300, marginBottom: 24 }}>
      {label ? (
        <div style={{ fontSize: 12, color: colors.textPrimary, marginBottom: 6 }}>{label}</div>
      ) : null}
      <div style={{ position: 'relative' }}>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            width: '100%',
            background: colors.inputBg,
            border: `1px solid ${colors.border}`,
            borderRadius: 5,
            height: 40,
            padding: rightAdornment ? '0 36px 0 12px' : '0 12px',
            outline: 'none',
            fontSize: 14
          }}
        />
        {rightAdornment ? (
          <div style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}>
            {rightAdornment}
          </div>
        ) : null}
      </div>
      {error ? (
        <div style={{ color: colors.error, fontSize: 14, lineHeight: '28px', marginTop: 12, display: 'flex', alignItems: 'center' }}>
          <span style={{
            display: 'inline-block',
            width: 19,
            height: 17,
            background: 'currentColor',
            maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")',
            WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            marginRight: 8
          }} />
          <span style={{ fontSize: 14, lineHeight: '28px', fontWeight: 400 }}>{error}</span>
        </div>
      ) : null}
    </div>
  )
}


