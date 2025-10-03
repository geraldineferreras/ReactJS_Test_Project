import React, { useEffect, useMemo, useState } from 'react'
import accountsData from '../../accounts.json'
import TextInput from '../inputs/TextInput'
import Button from '../inputs/Button'
import { radii } from '../../constants/colors'

function isStrongPassword(password) {
  const lengthOk = password.length >= 8
  const upper = /[A-Z]/.test(password)
  const lower = /[a-z]/.test(password)
  const number = /[0-9]/.test(password)
  const symbol = /[^A-Za-z0-9]/.test(password)
  return lengthOk && upper && lower && number && symbol
}

export default function AccountForm({ user, onLogout, onUserChange }) {
  function getAccountsFromStorage() {
    try {
      const raw = localStorage.getItem('accounts')
      if (raw) return JSON.parse(raw)
    } catch {}
    return accountsData
  }

  const [allAccounts, setAllAccounts] = useState(getAccountsFromStorage())
  const [username, setUsername] = useState(user.username)
  const [password, setPassword] = useState(user.password)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({ username: '', password: '' })

  const usernames = useMemo(() => allAccounts.map(a => a.username), [allAccounts])
  const usernamesLower = useMemo(() => allAccounts.map(a => a.username.toLowerCase()), [allAccounts])

  function computeErrors(nextUsername, nextPassword) {
    const newErrors = { username: '', password: '' }
    const nextU = nextUsername.trim()
    const currentLower = user.username.toLowerCase()
    const nextLower = nextU.toLowerCase()
    // Username uniqueness (case-insensitive). Allow unchanged username.
    if (nextLower !== currentLower && usernamesLower.includes(nextLower)) {
      newErrors.username = 'Username should be unique'
    }
    if (!isStrongPassword(nextPassword)) {
      newErrors.password = 'Password should have at least 8 characters, one uppercase letter, one lowercase letter, one number, and one symbol.'
    }
    return newErrors
  }

  function handleUpdate() {
    const newErrors = computeErrors(username, password)
    setErrors(newErrors)
    if (!newErrors.username && !newErrors.password) {
      const updated = { username: username.trim(), password }
      // Update session
      localStorage.setItem('session_user', JSON.stringify(updated))
      // Update accounts collection (persist in localStorage)
      const nextAccounts = allAccounts.map(a => {
        if (a.username.toLowerCase() === user.username.toLowerCase()) {
          return { username: updated.username, password: updated.password }
        }
        return a
      })
      setAllAccounts(nextAccounts)
      try { localStorage.setItem('accounts', JSON.stringify(nextAccounts)) } catch {}
      // flash message for login screen
      try { localStorage.setItem('update_success', '1') } catch {}
      // After successful update, log the user out and redirect to login
      try { localStorage.removeItem('session_user') } catch {}
      onLogout()
    }
  }

  // Live validation when fields change (after user interaction)
  useEffect(() => {
    const e = computeErrors(username, password)
    setErrors(e)
  }, [username, password])

  return (
    <div style={{
      width: 386,
      minHeight: 440,
      borderRadius: 10,
      background: '#F0F0F0',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',
      alignItems: 'center',
      border: '1px solid #000',
      boxShadow: '0px 4px 4px rgba(0,0,0,0.25)',
      paddingTop: 60
    }}>
      <div style={{ width: 300 }}>
        <div style={{ fontSize: 14, marginBottom: 50 }}>Hi {user.username},</div>
        <div style={{ width: 300, marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: '#222', marginBottom: 6 }}>username</div>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', background: '#fff', border: '1px solid #d1d5db', borderRadius: 5, height: 40, padding: '0 12px', outline: 'none', fontSize: 14 }}
            />
          </div>
          <div
            style={{
              color: '#F90000',
              fontSize: 14,
              lineHeight: '28px',
              marginTop: 12,
              height: 28,
              visibility: errors.username ? 'visible' : 'hidden',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <span style={{
              display: 'inline-block', width: 50, height: 30, background: 'currentColor',
              maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")',
              WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")',
              maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskSize: 'contain', WebkitMaskSize: 'contain', marginRight: 8, marginTop: 6
            }} />
            <span>{errors.username || 'placeholder'}</span>
          </div>
        </div>
        <div style={{ width: 300, marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: '#222', marginBottom: 6 }}>password</div>
          <div style={{ position: 'relative' }}>
            {showPassword ? (
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', boxSizing: 'border-box', background: '#fff', border: '1px solid #d1d5db', borderRadius: 5, height: 40, padding: '0 36px 0 12px', outline: 'none', fontSize: 14 }}
              />
            ) : (
              <input
                type="text"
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
                  if (pasted) setPassword(prev => prev + pasted)
                  e.preventDefault()
                }}
                onChange={() => {}}
                style={{ width: '100%', boxSizing: 'border-box', background: '#fff', border: '1px solid #d1d5db', borderRadius: 5, height: 40, padding: '0 36px 0 12px', outline: 'none', fontSize: 14, lineHeight: '40px' }}
              />
            )}
            <button
              aria-label="toggle password visibility"
              onClick={() => setShowPassword(s => !s)}
              style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', width: 21, height: 16 }}
            >
              <svg width="21" height="16" viewBox="0 0 21 16" fill={showPassword ? '#000000' : '#AFAFAF'} xmlns="http://www.w3.org/2000/svg">
                <path d="M10.5 0C5.833 0 1.917 3.063.5 8c1.417 4.938 5.333 8 10 8s8.583-3.062 10-8c-1.417-4.937-5.333-8-10-8Zm0 13.333A5.333 5.333 0 1 1 10.5 2.667a5.333 5.333 0 0 1 0 10.666Zm0-2.666a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"/>
              </svg>
            </button>
          </div>
          <div
            style={{
              color: '#F90000',
              fontSize: 14,
              lineHeight: '28px',
              marginTop: 12,
              height: 84,
              visibility: errors.password ? 'visible' : 'hidden',
              display: 'flex',
              alignItems: 'flex-start'
            }}
          >
            <span style={{
              display: 'inline-block', width: 50, height: 30, background: 'currentColor',
              maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")',
              WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27%23fff%27%3E%3Cpath d=%27M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2V9h2v5z%27/%3E%3C/svg%3E")',
              maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskSize: 'contain', WebkitMaskSize: 'contain', marginRight: 8, marginTop: 6
            }} />
            <span>{errors.password || 'placeholder'}</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 0 }}>
          <Button onClick={handleUpdate} style={{ width: 128 }}>Update Details</Button>
          <Button variant="danger" onClick={onLogout} style={{ width: 77 }}>Logout</Button>
        </div>
      </div>
    </div>
  )
}


