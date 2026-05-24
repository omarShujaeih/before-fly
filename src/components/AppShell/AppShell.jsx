import { Link, NavLink, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'

function getInitials(name, email) {
  const source = name || email || 'User'
  const parts = source.trim().split(/\s+/)

  if (parts.length > 1) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }

  return source.slice(0, 2).toUpperCase()
}

function AppShell({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/dashboard" aria-label="Before You Fly dashboard">
          <span className="brand-mark" aria-hidden="true">
            <img src="/logo.svg" alt="" />
          </span>
          <span>Before You Fly</span>
        </Link>

        <nav className="topnav" aria-label="Primary navigation">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>

        <div className="user-menu">
          <span className="avatar" aria-hidden="true">
            {getInitials(user?.name, user?.email)}
          </span>
          <div className="user-copy">
            <strong>{user?.name || 'Traveler'}</strong>
            <span>{user?.email}</span>
          </div>
          <button className="ghost-button" type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {children}
    </div>
  )
}

export default AppShell
