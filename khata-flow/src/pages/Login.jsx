import { useState } from "react"
import { Link } from "react-router-dom"
import api from "../api"

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  .lr{min-height:100vh;background:#07090f;display:flex;font-family:'DM Sans',sans-serif;overflow:hidden}
  .ll{width:50%;position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:80px;background:linear-gradient(135deg,#0d1117,#0a0c13);overflow:hidden}
  .ll::before{content:'';position:absolute;top:-200px;left:-200px;width:600px;height:600px;background:radial-gradient(circle,rgba(200,165,90,.12),transparent 70%);pointer-events:none}
  .lright{width:50%;display:flex;align-items:center;justify-content:center;padding:60px;background:#0a0c13;position:relative}
  .grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px);background-size:40px 40px;pointer-events:none}
  .brand{display:flex;align-items:center;gap:12px;margin-bottom:60px}
  .bicon{width:44px;height:44px;background:linear-gradient(135deg,#c8a55a,#e8c87a);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#07090f;box-shadow:0 0 30px rgba(200,165,90,.4)}
  .bname{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:#fff}
  .hero{font-family:'Playfair Display',serif;font-size:50px;font-weight:700;color:#fff;line-height:1.15;margin-bottom:20px}
  .hero span{background:linear-gradient(90deg,#c8a55a,#e8c87a);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .hsub{font-size:16px;color:rgba(255,255,255,.42);line-height:1.6;max-width:360px}
  .card{width:100%;max-width:420px;animation:fu .6s ease both}
  @keyframes fu{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  .ctitle{font-family:'Playfair Display',serif;font-size:32px;font-weight:700;color:#fff;margin-bottom:8px}
  .csub{font-size:14px;color:rgba(255,255,255,.38);margin-bottom:36px}
  .fg{margin-bottom:20px}
  .fl{display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:1.2px;color:rgba(255,255,255,.45);margin-bottom:7px}
  .fi{width:100%;padding:14px 16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:10px;color:#fff;font-size:14px;font-family:'DM Sans',sans-serif;outline:none;transition:all .25s}
  .fi::placeholder{color:rgba(255,255,255,.2)}
  .fi:focus{border-color:rgba(200,165,90,.5);background:rgba(200,165,90,.05);box-shadow:0 0 0 3px rgba(200,165,90,.08)}
  .fi.err{border-color:rgba(239,68,68,.5)}
  .ebanner{background:rgba(239,68,68,.09);border:1px solid rgba(239,68,68,.22);border-radius:10px;padding:12px 16px;font-size:13px;color:#f87171;margin-bottom:20px;display:flex;align-items:center;gap:8px}
  .sbtn{width:100%;padding:15px;background:linear-gradient(135deg,#c8a55a,#e8c87a);border:none;border-radius:10px;color:#07090f;font-size:15px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .25s;box-shadow:0 8px 30px rgba(200,165,90,.28);display:flex;align-items:center;justify-content:center;gap:8px}
  .sbtn:hover{transform:translateY(-1px);box-shadow:0 12px 40px rgba(200,165,90,.42)}
  .sbtn:disabled{opacity:.6;cursor:not-allowed;transform:none}
  .spin{width:16px;height:16px;border:2px solid rgba(7,9,15,.3);border-top-color:#07090f;border-radius:50%;animation:sp .7s linear infinite}
  @keyframes sp{to{transform:rotate(360deg)}}
  .div{display:flex;align-items:center;gap:16px;margin:28px 0}
  .dl{flex:1;height:1px;background:rgba(255,255,255,.07)}
  .dt{font-size:12px;color:rgba(255,255,255,.3)}
  .rp{text-align:center;font-size:14px;color:rgba(255,255,255,.38)}
  .rp a{color:#c8a55a;text-decoration:none;font-weight:500}
  .rp a:hover{color:#e8c87a}
`

function Login({ onLogin }) {
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")
  const [loading, setLoading]   = useState(false)

  const handleLogin = async () => {
    setError("")
    if (!email || !password) return setError("Please enter your email and password")
    setLoading(true)
    try {
      const res = await api.post("/auth/login", { email, password })
      localStorage.setItem("kf_token", res.data.token)
      localStorage.setItem("kf_user", JSON.stringify({
        firstName:    res.data.firstName,
        lastName:     res.data.lastName,
        email:        res.data.email,
        businessName: res.data.businessName,
      }))
      onLogin(res.data)
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{css}</style>
      <div className="lr">
        <div className="ll">
          <div className="brand">
            <div className="bicon">₹</div>
            <span className="bname">KhataFlow</span>
          </div>
          <div className="hero">Manage your<br /><span>business ledger</span><br />with clarity.</div>
          <p className="hsub">Track credits, payments and customers — all in one premium dashboard built for modern businesses.</p>
        </div>

        <div className="lright">
          <div className="grid-bg" />
          <div className="card">
            <div className="ctitle">Welcome back</div>
            <div className="csub">Sign in to your KhataFlow account</div>

            {error && <div className="ebanner"><span>⚠</span>{error}</div>}

            <div className="fg">
              <label className="fl">Email Address</label>
              <input
                type="email"
                className={`fi ${error ? "err" : ""}`}
                placeholder="you@business.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError("") }}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
              />
            </div>
            <div className="fg">
              <label className="fl">Password</label>
              <input
                type="password"
                className={`fi ${error ? "err" : ""}`}
                placeholder="••••••••"
                value={password}
                onChange={e => { setPassword(e.target.value); setError("") }}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
              />
            </div>

            <button className="sbtn" onClick={handleLogin} disabled={loading}>
              {loading ? <><div className="spin" />Signing in...</> : "Sign In to Dashboard"}
            </button>

            <div className="div"><div className="dl" /><span className="dt">OR</span><div className="dl" /></div>
            <div className="rp">Don't have an account? <Link to="/register">Create one free</Link></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login