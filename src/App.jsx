import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Events from './pages/Events'
import Communication from './pages/Communication'
import ClubProfile from './pages/ClubProfile'
import { ClubProvider } from './context/ClubContext'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <ClubProvider>
      <div className="min-h-screen bg-bg">
        <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/events" element={<Events />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/club-profile" element={<ClubProfile />} />
        </Routes>
      </div>
    </ClubProvider>
  )
}

export default App