import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import AppShell from '../components/AppShell/AppShell'
import { ProtectedRoute, PublicOnlyRoute } from '../components/ProtectedRoute/ProtectedRoute'
import Dashboard from '../pages/Dashboard/Dashboard'
import DestinationDetails from '../pages/DestinationDetails/DestinationDetails'
import Home from '../pages/Home/Home'
import Login from '../pages/Login/Login'
import NotFound from '../pages/NotFound/NotFound'
import Profile from '../pages/Profile/Profile'
import Register from '../pages/Register/Register'

function protectedPage(page) {
  return (
    <ProtectedRoute>
      <AppShell>{page}</AppShell>
    </ProtectedRoute>
  )
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />
        <Route path="/dashboard" element={protectedPage(<Dashboard />)} />
        <Route path="/profile" element={protectedPage(<Profile />)} />
        <Route path="/destinations/:countryCode" element={protectedPage(<DestinationDetails />)} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
