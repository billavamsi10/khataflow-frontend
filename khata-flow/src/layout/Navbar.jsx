import { Link, useLocation, useNavigate } from "react-router-dom"
import { useState, useRef, useEffect } from "react"

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');

.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  height: 72px;
  background: rgba(7,9,15,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex; align-items: center;
  padding: 0 32px;
  gap: 0;
  font-family: 'DM Sans', sans-serif;
}

.nb-brand {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; flex-shrink: 0;
}
.nb-icon {
  width: 38px; height: 38px;
  background: linear-gradient(135deg,#c8a55a,#e8c87a);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 17px; font-weight: 700; color: #07090f;
  box-shadow: 0 0 24px rgba(200,165,90,0.35);
}
.nb-brand-text {
  font-family: 'Playfair Display', serif;
  font-size: 19px; font-weight: 700; color: #fff;
}

.nb-nav {
  display: flex; align-items: center; gap: 2px;
  margin-left: 40px; flex: 1;
}
.nb-link {
  display: flex; align-items: center; gap: 7px;
  padding: 8px 14px;
  border-radius: 9px;
  text-decoration: none;
  font-size: 13px; font-weight: 500;
  color: rgba(255,255,255,0.45);
  transition: all 0.2s;
  position: relative;
}
.nb-link:hover { color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.04); }
.nb-link.active { color: #fff; background: rgba(200,165,90,0.1); border: 1px solid rgba(200,165,90,0.18); }
.nb-link.active .nb-link-icon { color: #c8a55a; }
.nb-link-icon { font-size: 15px; }

.nb-right { display: flex; align-items: center; gap: 10px; margin-left: auto; }

/* Quick stats pill */
.nb-stats {
  display: flex; align-items: center; gap: 12px;
  padding: 7px 14px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 10px;
  font-size: 12px; color: rgba(255,255,255,0.4);
}
.nb-stat-val { font-weight: 600; font-size: 13px; color: #c8a55a; margin-left: 4px; }
.nb-stat-sep { width: 1px; height: 14px; background: rgba(255,255,255,0.08); }

/* Dashboard toggle button */
.nb-dash-btn {
  display: flex; align-items: center; gap: 7px;
  padding: 8px 14px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  color: rgba(255,255,255,0.6);
  font-size: 13px; font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer; transition: all 0.2s;
}
.nb-dash-btn:hover { background: rgba(200,165,90,0.08); border-color: rgba(200,165,90,0.2); color: #fff; }
.nb-dash-btn.open { background: rgba(200,165,90,0.1); border-color: rgba(200,165,90,0.25); color: #c8a55a; }

/* Profile button */
.nb-profile-btn {
  display: flex; align-items: center; gap: 8px;
  padding: 5px 12px 5px 5px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 10px;
  cursor: pointer; transition: all 0.2s;
  position: relative;
}
.nb-profile-btn:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.12); }
.nb-avatar {
  width: 32px; height: 32px; border-radius: 8px;
  background: linear-gradient(135deg,rgba(200,165,90,0.3),rgba(200,165,90,0.1));
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 600; color: #c8a55a;
  flex-shrink: 0;
}
.nb-profile-name { font-size: 13px; font-weight: 500; color: #fff; line-height: 1.2; }
.nb-profile-role { font-size: 10px; color: rgba(255,255,255,0.35); }
.nb-chevron { font-size: 10px; color: rgba(255,255,255,0.3); margin-left: 2px; transition: transform 0.2s; }
.nb-chevron.open { transform: rotate(180deg); }

/* Dropdown panels */
.nb-dropdown {
  position: absolute; top: calc(100% + 8px);
  background: #0d1117;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  overflow: hidden;
  animation: dropIn 0.2s ease;
  z-index: 2000;
  box-shadow: 0 20px 60px rgba(0,0,0,0.6);
}
@keyframes dropIn {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Profile dropdown */
.prof-dropdown { right: 0; width: 280px; }
.prof-header {
  padding: 20px;
  background: linear-gradient(135deg,rgba(200,165,90,0.08),transparent);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  display: flex; align-items: center; gap: 12px;
}
.prof-avatar-lg {
  width: 48px; height: 48px; border-radius: 12px;
  background: linear-gradient(135deg,rgba(200,165,90,0.3),rgba(200,165,90,0.1));
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; font-weight: 600; color: #c8a55a; flex-shrink: 0;
}
.prof-name { font-size: 15px; font-weight: 600; color: #fff; margin-bottom: 2px; }
.prof-email { font-size: 12px; color: rgba(255,255,255,0.35); }
.prof-biz {
  font-size: 11px; color: #c8a55a; margin-top: 2px;
  background: rgba(200,165,90,0.1); border: 1px solid rgba(200,165,90,0.15);
  display: inline-block; padding: 1px 7px; border-radius: 4px;
}
.prof-menu { padding: 8px; }
.prof-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 9px;
  font-size: 13px; color: rgba(255,255,255,0.6);
  cursor: pointer; transition: all 0.15s; text-decoration: none;
}
.prof-item:hover { background: rgba(255,255,255,0.05); color: #fff; }
.prof-item.danger:hover { background: rgba(239,68,68,0.08); color: #ef4444; }
.prof-item-icon { font-size: 15px; width: 20px; text-align: center; }
.prof-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 4px 8px; }

/* Dashboard drawer */
.dash-dropdown { left: 50%; transform: translateX(-50%); width: 560px; }
.dash-dropdown-inner { padding: 20px; }
.dash-dd-title {
  font-family: 'Playfair Display', serif;
  font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 4px;
}
.dash-dd-sub { font-size: 12px; color: rgba(255,255,255,0.35); margin-bottom: 18px; }
.dash-cards { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-bottom: 16px; }
.dash-card {
  padding: 16px 14px; border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.06);
  cursor: pointer; transition: all 0.2s; text-decoration: none;
  display: block;
}
.dash-card:hover { transform: translateY(-2px); }
.dash-card-g  { background: rgba(34,197,94,0.07);  border-color: rgba(34,197,94,0.12); }
.dash-card-o  { background: rgba(200,165,90,0.07); border-color: rgba(200,165,90,0.12); }
.dash-card-b  { background: rgba(59,130,246,0.07); border-color: rgba(59,130,246,0.12); }
.dash-card:hover.dash-card-g  { box-shadow: 0 8px 24px rgba(34,197,94,0.12); }
.dash-card:hover.dash-card-o  { box-shadow: 0 8px 24px rgba(200,165,90,0.12); }
.dash-card:hover.dash-card-b  { box-shadow: 0 8px 24px rgba(59,130,246,0.12); }
.dash-card-icon { font-size: 20px; margin-bottom: 8px; }
.dash-card-label { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; font-weight: 500; margin-bottom: 4px; }
.dash-card-val { font-size: 22px; font-weight: 700; color: #fff; font-family: 'Playfair Display', serif; }
.dash-card-sub { font-size: 11px; margin-top: 2px; }
.dash-card-g .dash-card-label,.dash-card-g .dash-card-sub { color: rgba(34,197,94,0.7); }
.dash-card-o .dash-card-label,.dash-card-o .dash-card-sub { color: rgba(200,165,90,0.7); }
.dash-card-b .dash-card-label,.dash-card-b .dash-card-sub { color: rgba(59,130,246,0.7); }
.dash-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dash-action {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 12px; border-radius: 9px;
  font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.55);
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
  cursor: pointer; transition: all 0.15s; text-decoration: none;
}
.dash-action:hover { background: rgba(200,165,90,0.07); border-color: rgba(200,165,90,0.15); color: #fff; }
.dash-action-icon { font-size: 14px; }
`

const NAV = [
  { path: "/",             icon: "⊞", label: "Dashboard"    },
  { path: "/customers",    icon: "👥", label: "Customers"    },
  { path: "/transactions", icon: "⇄", label: "Transactions" },
]

export default function Navbar({ user = {}, onLogout }) {
  const location  = useLocation()
  const navigate  = useNavigate()
  const [profOpen,  setProfOpen]  = useState(false)
  const [dashOpen,  setDashOpen]  = useState(false)
  const [stats,     setStats]     = useState({ totalCustomers:0, totalCredit:0, totalPayment:0 })
  const profRef = useRef(null)
  const dashRef = useRef(null)

  useEffect(() => {
    fetch("http://localhost:8080/dashboard")
      .then(r => r.json()).then(setStats).catch(() => {})
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (profRef.current && !profRef.current.contains(e.target)) setProfOpen(false)
      if (dashRef.current && !dashRef.current.contains(e.target)) setDashOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const initials = ((user.firstName||"U")[0]+(user.lastName||"")[0]).toUpperCase()
  const outstanding = (stats.totalCredit||0) - (stats.totalPayment||0)

  return (
    <>
      <style>{css}</style>
      <nav className="navbar">
        {/* Brand */}
        <Link to="/" className="nb-brand">
          <div className="nb-icon">₹</div>
          <span className="nb-brand-text">KhataFlow</span>
        </Link>

        {/* Nav links */}
        <div className="nb-nav">
          {NAV.map(n => (
            <Link key={n.path} to={n.path}
              className={`nb-link ${location.pathname === n.path ? "active" : ""}`}>
              <span className="nb-link-icon">{n.icon}</span>
              {n.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="nb-right">

          {/* Quick stats pill */}
          <div className="nb-stats">
            <span>Outstanding <span className="nb-stat-val">₹{outstanding.toLocaleString("en-IN")}</span></span>
            <div className="nb-stat-sep" />
            <span>Customers <span className="nb-stat-val">{stats.totalCustomers}</span></span>
          </div>

          {/* Dashboard panel toggle */}
          <div style={{ position: "relative" }} ref={dashRef}>
            <button className={`nb-dash-btn ${dashOpen ? "open" : ""}`}
              onClick={() => { setDashOpen(o => !o); setProfOpen(false) }}>
              ◫ Overview {dashOpen ? "▲" : "▼"}
            </button>

            {dashOpen && (
              <div className="nb-dropdown dash-dropdown">
                <div className="dash-dropdown-inner">
                  <div className="dash-dd-title">Business Overview</div>
                  <div className="dash-dd-sub">Live snapshot of your KhataFlow account</div>
                  <div className="dash-cards">
                    <a href="/customers" className="dash-card dash-card-g"
                      onClick={() => { setDashOpen(false); navigate("/customers") }}>
                      <div className="dash-card-icon">👥</div>
                      <div className="dash-card-label">Customers</div>
                      <div className="dash-card-val">{stats.totalCustomers}</div>
                      <div className="dash-card-sub">Total accounts</div>
                    </a>
                    <a href="/transactions" className="dash-card dash-card-o"
                      onClick={() => { setDashOpen(false); navigate("/transactions") }}>
                      <div className="dash-card-icon">💳</div>
                      <div className="dash-card-label">Credit Given</div>
                      <div className="dash-card-val">₹{((stats.totalCredit||0)/1000).toFixed(1)}k</div>
                      <div className="dash-card-sub">Total udhar</div>
                    </a>
                    <a href="/transactions" className="dash-card dash-card-b"
                      onClick={() => { setDashOpen(false); navigate("/transactions") }}>
                      <div className="dash-card-icon">✓</div>
                      <div className="dash-card-label">Recovered</div>
                      <div className="dash-card-val">₹{((stats.totalPayment||0)/1000).toFixed(1)}k</div>
                      <div className="dash-card-sub">Payments in</div>
                    </a>
                  </div>
                  <div className="dash-actions">
                    <a className="dash-action" onClick={() => { setDashOpen(false); navigate("/customers") }}>
                      <span className="dash-action-icon">➕</span> Add Customer
                    </a>
                    <a className="dash-action" onClick={() => { setDashOpen(false); navigate("/transactions") }}>
                      <span className="dash-action-icon">₹</span> New Transaction
                    </a>
                    <a className="dash-action" onClick={() => { setDashOpen(false); navigate("/") }}>
                      <span className="dash-action-icon">⊞</span> Full Dashboard
                    </a>
                    <a className="dash-action" onClick={() => { setDashOpen(false); navigate("/transactions") }}>
                      <span className="dash-action-icon">📋</span> All Transactions
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile button + dropdown */}
          <div style={{ position: "relative" }} ref={profRef}>
            <div className="nb-profile-btn"
              onClick={() => { setProfOpen(o => !o); setDashOpen(false) }}>
              <div className="nb-avatar">{initials}</div>
              <div>
                <div className="nb-profile-name">{user.firstName}</div>
                <div className="nb-profile-role">{user.businessName || "Admin"}</div>
              </div>
              <span className={`nb-chevron ${profOpen ? "open" : ""}`}>▼</span>
            </div>

            {profOpen && (
              <div className="nb-dropdown prof-dropdown">
                <div className="prof-header">
                  <div className="prof-avatar-lg">{initials}</div>
                  <div>
                    <div className="prof-name">{user.firstName} {user.lastName}</div>
                    <div className="prof-email">{user.email}</div>
                    {user.businessName && <div className="prof-biz">{user.businessName}</div>}
                  </div>
                </div>
                <div className="prof-menu">
                  <Link to="/" className="prof-item" onClick={() => setProfOpen(false)}>
                    <span className="prof-item-icon">⊞</span> Dashboard
                  </Link>
                  <Link to="/customers" className="prof-item" onClick={() => setProfOpen(false)}>
                    <span className="prof-item-icon">👥</span> My Customers
                  </Link>
                  <Link to="/transactions" className="prof-item" onClick={() => setProfOpen(false)}>
                    <span className="prof-item-icon">⇄</span> Transactions
                  </Link>
                  <div className="prof-divider" />
                  <div className="prof-item" style={{color:"rgba(255,255,255,0.35)",fontSize:"11px",cursor:"default",paddingBottom:0}}>
                    Logged in as {user.email}
                  </div>
                  <div className="prof-divider" />
                  <div className="prof-item danger" onClick={() => { setProfOpen(false); onLogout() }}>
                    <span className="prof-item-icon">↩</span> Sign Out
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </nav>
    </>
  )
}