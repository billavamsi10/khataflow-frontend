import { Routes, Route, Navigate } from "react-router-dom"
import { useState } from "react"
import api from "./api"
import Navbar from "./layout/Navbar"
import Dashboard from "./pages/Dashboard"
import Customers from "./pages/Customers"
import Transactions from "./pages/Transactions"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("kf_user")
    const token = localStorage.getItem("kf_token")
    if (saved && token) {
      try { return JSON.parse(saved) } catch { return null }
    }
    return null
  })

  const handleLogin = (data) => setUser(data)

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout")
    } catch (_) {}
    localStorage.removeItem("kf_token")
    localStorage.removeItem("kf_user")
    setUser(null)
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login"    element={<Login    onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onRegister={handleLogin} />} />
        <Route path="*"         element={<Navigate to="/login" />} />
      </Routes>
    )
  }

  return (
    <div style={{ minHeight: "100vh", background: "#07090f" }}>
      <Navbar user={user} onLogout={handleLogout} />
      <div style={{ paddingTop: "72px" }}>
        <Routes>
          <Route path="/"             element={<Dashboard />} />
          <Route path="/customers"    element={<Customers />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="*"             element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  )
}

export default App