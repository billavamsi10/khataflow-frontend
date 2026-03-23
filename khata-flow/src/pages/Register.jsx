import { useState } from "react"
import { Link } from "react-router-dom"
import api from "../api"

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  .rr{min-height:100vh;background:#07090f;display:flex;font-family:'DM Sans',sans-serif}
  .rl{width:40%;position:relative;display:flex;flex-direction:column;justify-content:space-between;padding:60px;background:linear-gradient(160deg,#0f1420,#0a0c13);overflow:hidden}
  .rl::before{content:'';position:absolute;top:40%;left:50%;transform:translate(-50%,-50%);width:500px;height:500px;background:radial-gradient(circle,rgba(200,165,90,.1),transparent 65%);pointer-events:none}
  .rright{flex:1;display:flex;align-items:center;justify-content:center;padding:60px;background:#0a0c13;position:relative;overflow-y:auto}
  .grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px);background-size:40px 40px;pointer-events:none}
  .brand{display:flex;align-items:center;gap:12px;z-index:1}
  .bicon{width:44px;height:44px;background:linear-gradient(135deg,#c8a55a,#e8c87a);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#07090f;box-shadow:0 0 30px rgba(200,165,90,.4)}
  .bname{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:#fff}
  .lcenter{z-index:1}
  .lh{font-family:'Playfair Display',serif;font-size:42px;font-weight:700;color:#fff;line-height:1.2;margin-bottom:18px}
  .lh span{background:linear-gradient(90deg,#c8a55a,#e8c87a);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .lb{color:rgba(255,255,255,.38);font-size:14px;line-height:1.7;max-width:300px}
  .fps{display:flex;flex-direction:column;gap:10px;margin-top:32px;z-index:1}
  .fp{display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(255,255,255,.5)}
  .fdot{width:6px;height:6px;border-radius:50%;background:#c8a55a;flex-shrink:0}
  .lf{z-index:1;font-size:11px;color:rgba(255,255,255,.18)}
  .card{width:100%;max-width:460px;position:relative;z-index:1;animation:fu .6s ease both}
  @keyframes fu{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  .ctitle{font-family:'Playfair Display',serif;font-size:28px;font-weight:700;color:#fff;margin-bottom:6px}
  .csub{font-size:13px;color:rgba(255,255,255,.35);margin-bottom:32px}
  .row2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .fg{margin-bottom:16px}
  .fl{display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:1.2px;color:rgba(255,255,255,.4);margin-bottom:7px}
  .fi{width:100%;padding:12px 14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:10px;color:#fff;font-size:14px;font-family:'DM Sans',sans-serif;outline:none;transition:all .2s}
  .fi::placeholder{color:rgba(255,255,255,.18)}
  .fi:focus{border-color:rgba(200,165,90,.45);background:rgba(200,165,90,.04);box-shadow:0 0 0 3px rgba(200,165,90,.08)}
  .fsel{width:100%;padding:12px 14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:10px;color:rgba(255,255,255,.7);font-size:14px;font-family:'DM Sans',sans-serif;outline:none;cursor:pointer;appearance:none;transition:all .2s}
  .fsel:focus{border-color:rgba(200,165,90,.45);box-shadow:0 0 0 3px rgba(200,165,90,.08)}
  .fsel option{background:#1a1f2e}
  .ebanner{background:rgba(239,68,68,.09);border:1px solid rgba(239,68,68,.22);border-radius:10px;padding:12px 16px;font-size:13px;color:#f87171;margin-bottom:18px;display:flex;align-items:center;gap:8px}
  .sbtn{width:100%;padding:14px;background:linear-gradient(135deg,#c8a55a,#e8c87a);border:none;border-radius:10px;color:#07090f;font-size:14px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .25s;box-shadow:0 8px 28px rgba(200,165,90,.25);display:flex;align-items:center;justify-content:center;gap:8px}
  .sbtn:hover{transform:translateY(-1px);box-shadow:0 14px 36px rgba(200,165,90,.38)}
  .sbtn:disabled{opacity:.6;cursor:not-allowed;transform:none}
  .spin{width:15px;height:15px;border:2px solid rgba(7,9,15,.3);border-top-color:#07090f;border-radius:50%;animation:sp .7s linear infinite}
  @keyframes sp{to{transform:rotate(360deg)}}
  .terms{display:flex;align-items:flex-start;gap:10px;margin-bottom:20px;font-size:13px;color:rgba(255,255,255,.38);line-height:1.5}
  .terms input{accent-color:#c8a55a;width:15px;height:15px;margin-top:2px;flex-shrink:0;cursor:pointer}
  .terms a{color:#c8a55a;text-decoration:none}
  .lp{text-align:center;font-size:14px;color:rgba(255,255,255,.35);margin-top:20px}
  .lp a{color:#c8a55a;text-decoration:none;font-weight:500}
  .sb{display:flex;gap:4px;margin-top:6px}
  .ss{height:3px;flex:1;border-radius:2px;background:rgba(255,255,255,.07);transition:background .3s}
`

const strengthColors = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"]
const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"]
function getStrength(pw) {
  if (!pw) return 0
  if (pw.length < 6) return 1
  if (pw.length < 10) return 2
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) return 4
  return 3
}

function Register({ onRegister }) {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    businessName: "", businessType: "", password: "", confirm: ""
  })
  const [agreed, setAgreed]   = useState(false)
  const [error, setError]     = useState("")
  const [loading, setLoading] = useState(false)
  const strength = getStrength(form.password)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleRegister = async () => {
    setError("")
    if (!form.firstName || !form.email || !form.password)
      return setError("First name, email and password are required")
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters")
    if (form.password !== form.confirm)
      return setError("Passwords do not match")
    if (!agreed)
      return setError("Please accept the terms and conditions")

    setLoading(true)
    try {
      const res = await api.post("/auth/register", {
        firstName:    form.firstName,
        lastName:     form.lastName,
        email:        form.email,
        password:     form.password,
        phone:        form.phone,
        businessName: form.businessName,
        businessType: form.businessType,
      })
      localStorage.setItem("kf_token", res.data.token)
      localStorage.setItem("kf_user", JSON.stringify({
        firstName:    res.data.firstName,
        lastName:     res.data.lastName,
        email:        res.data.email,
        businessName: res.data.businessName,
      }))
      onRegister(res.data)
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{css}</style>
      <div className="rr">
        <div className="rl">
          <div className="brand"><div className="bicon">₹</div><span className="bname">KhataFlow</span></div>
          <div className="lcenter">
            <div className="lh">Start your<br /><span>free account</span><br />today.</div>
            <div className="lb">Join thousands of businesses managing their Khata digitally — faster, cleaner and smarter.</div>
            <div className="fps">
              {["Unlimited customers & transactions","Real-time balance tracking","One-click credit & payment logs","Beautiful dashboard analytics"].map(f => (
                <div className="fp" key={f}><div className="fdot" />{f}</div>
              ))}
            </div>
          </div>
          <div className="lf">© {new Date().getFullYear()} KhataFlow. All rights reserved.</div>
        </div>

        <div className="rright">
          <div className="grid-bg" />
          <div className="card">
            <div className="ctitle">Create Account</div>
            <div className="csub">Fill in your details to get started</div>
            {error && <div className="ebanner"><span>⚠</span>{error}</div>}

            <div className="row2">
              <div className="fg"><label className="fl">First Name *</label><input className="fi" placeholder="Ravi" value={form.firstName} onChange={e => { set("firstName", e.target.value); setError("") }} /></div>
              <div className="fg"><label className="fl">Last Name</label><input className="fi" placeholder="Kumar" value={form.lastName} onChange={e => set("lastName", e.target.value)} /></div>
            </div>
            <div className="fg"><label className="fl">Email Address *</label><input type="email" className="fi" placeholder="you@business.com" value={form.email} onChange={e => { set("email", e.target.value); setError("") }} /></div>
            <div className="fg"><label className="fl">Phone Number</label><input className="fi" placeholder="+91 98765 43210" value={form.phone} onChange={e => set("phone", e.target.value)} /></div>
            <div className="row2">
              <div className="fg"><label className="fl">Business Name</label><input className="fi" placeholder="Kumar Stores" value={form.businessName} onChange={e => set("businessName", e.target.value)} /></div>
              <div className="fg">
                <label className="fl">Business Type</label>
                <select className="fsel" value={form.businessType} onChange={e => set("businessType", e.target.value)}>
                  <option value="">Select...</option>
                  <option value="retail">Retail Shop</option>
                  <option value="wholesale">Wholesale</option>
                  <option value="service">Service</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="fg">
              <label className="fl">Password *</label>
              <input type="password" className="fi" placeholder="Min. 6 characters" value={form.password} onChange={e => { set("password", e.target.value); setError("") }} />
              {form.password.length > 0 && (
                <div>
                  <div className="sb">{[1,2,3,4].map(i => <div key={i} className="ss" style={{ background: i <= strength ? strengthColors[strength] : undefined }} />)}</div>
                  <div style={{ fontSize:"11px", color: strengthColors[strength], marginTop:"4px" }}>{strengthLabels[strength]}</div>
                </div>
              )}
            </div>
            <div className="fg"><label className="fl">Confirm Password *</label><input type="password" className="fi" placeholder="Re-enter password" value={form.confirm} onChange={e => { set("confirm", e.target.value); setError("") }} /></div>

            <div className="terms">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
              <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a> of KhataFlow</span>
            </div>

            <button className="sbtn" onClick={handleRegister} disabled={loading}>
              {loading ? <><div className="spin" />Creating account...</> : "Create My Account"}
            </button>
            <div className="lp">Already have an account? <Link to="/login">Sign in</Link></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register