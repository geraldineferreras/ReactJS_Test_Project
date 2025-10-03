import React, { useState } from 'react'
import accounts from '../../accounts.json'
import TextInput from '../inputs/TextInput'
import Button from '../inputs/Button'
import { colors, radii } from '../../constants/colors'

export default function LoginForm({ onSuccess }) {
  function getAccounts() {
    try {
      const raw = localStorage.getItem('accounts')
      if (raw) return JSON.parse(raw)
    } catch {}
    return accounts
  }

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ username: '', password: '' })

  function handleSubmit(e) {
    e.preventDefault()
    const list = getAccounts()
    const uname = username.trim()
    const found = list.find(a => a.username === uname)
    if (found) {
      if (found.password === password) {
        setErrors({ username: '', password: '' })
        localStorage.setItem('session_user', JSON.stringify(found))
        onSuccess(found)
        return
      } else {
        setErrors(prev => ({ ...prev, username: 'Account exists, Incorrect Password' }))
      }
    }
    if (!found || found.password !== password) {
      setErrors(prev => ({ ...prev, password: 'Account Credentials are Invalid' }))
    }
  }

  const showUpdateNotice = typeof window !== 'undefined' && localStorage.getItem('update_success') === '1'
  if (showUpdateNotice) {
    localStorage.removeItem('update_success')
  }

  return (
    <div style={{
      width: 386,
      height: 520,
      borderRadius: 10,
      background: '#F0F0F0',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'flex-start',
      border: '1px solid #000000',
      boxShadow: '0px 4px 4px rgba(0,0,0,0.25)'
    }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginLeft: 33 }}>
        {showUpdateNotice ? (
          <div style={{ color: '#16a34a', marginBottom: 12 }}>Details updated. Please log in with your new credentials.</div>
        ) : null}
        <div style={{ width: 300, marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: '#222222', marginBottom: 6 }}>username</div>
          <div style={{ position: 'relative' }}>
            <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', background: '#ffffff', border: '1px solid #d1d5db', borderRadius: 5, height: 40, padding: '0 12px', outline: 'none', fontSize: 14 }} />
          </div>
          {errors.username ? (
            <div style={{ color: '#F90000', fontSize: 14, lineHeight: '28px', marginTop: 12, display: 'flex', alignItems: 'center' }}>
              <span style={{ display: 'inline-block', width: 19, height: 17, background: 'currentColor', maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")', WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskSize: 'contain', WebkitMaskSize: 'contain', marginRight: 8 }} />
              <span style={{ fontSize: 14, lineHeight: '28px', fontWeight: 400 }}>{errors.username}</span>
            </div>
          ) : null}
        </div>
        <div style={{ width: 300, marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: '#222222', marginBottom: 6 }}>password</div>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="password"
              value={'*'.repeat(password.length)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace') {
                  setPassword(prev => prev.slice(0, -1))
                  e.preventDefault()
                } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                  setPassword(prev => prev + e.key)
                  e.preventDefault()
                }
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData?.getData('text') || ''
                if (pasted) {
                  setPassword(prev => prev + pasted)
                }
                e.preventDefault()
              }}
              onChange={() => {}}
              style={{ width: '100%', background: '#ffffff', border: '1px solid #d1d5db', borderRadius: 5, height: 40, padding: '0 12px', outline: 'none', fontSize: 14, lineHeight: '40px' }}
            />
          </div>
          {errors.password ? (
            <div style={{ color: '#F90000', fontSize: 14, lineHeight: '28px', marginTop: 12, display: 'flex', alignItems: 'center' }}>
              <span style={{ display: 'inline-block', width: 19, height: 17, background: 'currentColor', maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")', WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskSize: 'contain', WebkitMaskSize: 'contain', marginRight: 8 }} />
              <span style={{ fontSize: 14, lineHeight: '28px', fontWeight: 400 }}>{errors.password}</span>
            </div>
          ) : null}
        </div>
        <button type="submit" style={{ background: '#5E5BFF', color: '#ffffff', border: '1px solid #5E5BFF', borderRadius: 5, padding: '10px 15px', fontSize: 14, cursor: 'pointer', opacity: 1, boxShadow: '0 1px 2px rgba(0,0,0,0.15)', alignSelf: 'flex-start', marginTop: 8 }}>Login</button>
      </form>
    </div>
  )
}


