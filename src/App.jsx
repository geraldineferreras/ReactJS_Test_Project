import './App.css'
import React, { useEffect, useState } from 'react'
import LoginForm from './components/forms/LoginForm'
import AccountForm from './components/forms/AccountForm'

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('session_user')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {}
    }
  }, [])

  function handleLogout() {
    localStorage.removeItem('session_user')
    setUser(null)
  }

  return (
    <main>
      {user ? (
        <AccountForm user={user} onLogout={handleLogout} onUserChange={setUser} />
      ) : (
        <LoginForm onSuccess={setUser} />
      )}
    </main>
  )
}
