import { useEffect, useState, useMemo } from "react"
import api from "../api"

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
.pr{min-height:100vh;background:#07090f;font-family:'DM Sans',sans-serif;color:#fff;padding:40px 48px}
.ph{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px}
.pt{font-family:'Playfair Display',serif;font-size:30px;font-weight:700;margin-bottom:4px}
.ps{font-size:13px;color:rgba(255,255,255,0.35)}
.btn{display:flex;align-items:center;gap:7px;padding:9px 16px;border-radius:10px;font-size:13px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;border:none;transition:all .2s}
.bg{background:linear-gradient(135deg,#c8a55a,#e8c87a);color:#07090f;box-shadow:0 4px 18px rgba(200,165,90,0.22)}
.bg:hover{transform:translateY(-1px);box-shadow:0 8px 26px rgba(200,165,90,0.35)}
.filters{display:flex;gap:8px;margin-bottom:22px}
.fc{padding:7px 14px;border-radius:8px;font-size:12px;font-weight:500;cursor:pointer;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.03);color:rgba(255,255,255,0.45);transition:all .2s;font-family:'DM Sans',sans-serif}
.fc:hover{color:rgba(255,255,255,0.7)}
.fc.fa{background:rgba(255,255,255,0.07);border-color:rgba(255,255,255,0.14);color:#fff}
.fc.fc2{background:rgba(200,165,90,0.1);border-color:rgba(200,165,90,0.22);color:#c8a55a}
.fc.fp{background:rgba(34,197,94,0.09);border-color:rgba(34,197,94,0.18);color:#22c55e}
.tw{background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:16px;overflow:hidden}
table{width:100%;border-collapse:collapse}
th{padding:13px 20px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:1.2px;color:rgba(255,255,255,0.3);font-weight:500;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(255,255,255,0.05)}
td{padding:14px 20px;font-size:14px;color:rgba(255,255,255,0.65);border-bottom:1px solid rgba(255,255,255,0.03);transition:background .15s}
tr:last-child td{border-bottom:none}
tbody tr:hover td{background:rgba(200,165,90,0.03)}
.idb{font-size:12px;color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.04);padding:3px 7px;border-radius:4px;font-family:monospace}
.cc{display:flex;align-items:center;gap:10px}
.ca{width:32px;height:32px;border-radius:8px;background:rgba(200,165,90,0.1);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:#c8a55a;flex-shrink:0;text-transform:uppercase}
.tb{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:500}
.tc{background:rgba(200,165,90,0.1);color:#c8a55a;border:1px solid rgba(200,165,90,0.18)}
.tpy{background:rgba(34,197,94,0.09);color:#22c55e;border:1px solid rgba(34,197,94,0.15)}
.tln{background:rgba(168,85,247,0.1);color:#a855f7;border:1px solid rgba(168,85,247,0.18)}
.ac{color:#c8a55a;font-weight:600}
.ap{color:#22c55e;font-weight:600}
.al{color:#a855f7;font-weight:600}
.db{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.14);color:#ef4444;cursor:pointer;font-size:14px;transition:all .2s}
.db:hover{background:rgba(239,68,68,0.16)}
.int-badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;color:rgba(168,85,247,0.8);background:rgba(168,85,247,0.08);border:1px solid rgba(168,85,247,0.14);padding:2px 7px;border-radius:4px}
.cbadge{display:inline-flex;align-items:center;background:rgba(200,165,90,0.12);color:#c8a55a;border:1px solid rgba(200,165,90,0.18);border-radius:6px;font-size:12px;font-weight:600;padding:2px 8px;margin-left:10px}
.es{text-align:center;padding:60px;color:rgba(255,255,255,0.3)}
.loading-state{text-align:center;padding:60px;color:rgba(255,255,255,0.3);font-size:14px;display:flex;align-items:center;justify-content:center;gap:10px}
.loading-spin{width:16px;height:16px;border:2px solid rgba(255,255,255,0.1);border-top-color:rgba(200,165,90,0.6);border-radius:50%;animation:sp2 .8s linear infinite}
@keyframes sp2{to{transform:rotate(360deg)}}
.error-banner{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.18);border-radius:12px;padding:14px 18px;font-size:13px;color:#f87171;margin-bottom:20px}
.mo{position:fixed;inset:0;background:rgba(0,0,0,0.75);display:flex;align-items:center;justify-content:center;z-index:2000;backdrop-filter:blur(6px);animation:fi .2s ease}
@keyframes fi{from{opacity:0}to{opacity:1}}
.md{background:#0d1220;border:1px solid rgba(255,255,255,0.08);border-radius:22px;padding:0;max-width:96vw;max-height:92vh;overflow-y:auto;animation:su .3s ease;position:relative;display:flex;flex-direction:column}
@keyframes su{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
.md-body{display:grid;gap:0;flex:1}
.md-left{padding:30px 28px 28px;border-right:1px solid rgba(255,255,255,0.05)}
.md-right{padding:30px 28px 28px;display:flex;flex-direction:column;gap:0}
.mc{position:absolute;top:16px;right:16px;width:30px;height:30px;border-radius:7px;background:rgba(255,255,255,0.05);border:none;color:rgba(255,255,255,0.5);cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;transition:all .2s;z-index:10}
.mc:hover{background:rgba(255,255,255,0.1);color:#fff}
.md-header{padding:24px 28px 18px;border-bottom:1px solid rgba(255,255,255,0.05)}
.mdt{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#fff;margin-bottom:4px}
.mds{font-size:13px;color:rgba(255,255,255,0.35)}
.fg{margin-bottom:15px}
.fl{display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:1.2px;color:rgba(255,255,255,0.38);margin-bottom:6px}
.fi2{width:100%;padding:11px 13px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:10px;color:#fff;font-size:14px;font-family:'DM Sans',sans-serif;outline:none;transition:all .2s;box-sizing:border-box}
.fi2::placeholder{color:rgba(255,255,255,0.18)}
.fi2:focus{border-color:rgba(200,165,90,0.45);background:rgba(200,165,90,0.04);box-shadow:0 0 0 3px rgba(200,165,90,0.07)}
.fsel{width:100%;padding:11px 13px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:10px;color:rgba(255,255,255,0.7);font-size:14px;font-family:'DM Sans',sans-serif;outline:none;cursor:pointer;appearance:none;transition:all .2s;box-sizing:border-box}
.fsel:focus{border-color:rgba(200,165,90,0.45);box-shadow:0 0 0 3px rgba(200,165,90,0.07)}
.fsel option{background:#1a1f2e}
.ttog{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin-bottom:15px}
.to{padding:10px 8px;border-radius:9px;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.03);color:rgba(255,255,255,0.4);font-size:12px;font-weight:500;cursor:pointer;text-align:center;transition:all .2s;font-family:'DM Sans',sans-serif}
.to.sc{background:rgba(200,165,90,0.1);border-color:rgba(200,165,90,0.28);color:#c8a55a}
.to.sp{background:rgba(34,197,94,0.09);border-color:rgba(34,197,94,0.22);color:#22c55e}
.to.sloan{background:rgba(168,85,247,0.1);border-color:rgba(168,85,247,0.28);color:#a855f7}
.int-toggle-row{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:rgba(168,85,247,0.05);border:1px solid rgba(168,85,247,0.12);border-radius:10px;margin-bottom:14px;cursor:pointer;transition:all .2s}
.int-toggle-row:hover{border-color:rgba(168,85,247,0.25);background:rgba(168,85,247,0.09)}
.int-toggle-label{font-size:13px;font-weight:500;color:rgba(255,255,255,0.7);display:flex;align-items:center;gap:8px}
.sw-track{width:36px;height:20px;background:rgba(255,255,255,0.1);border-radius:10px;position:relative;transition:background .2s;flex-shrink:0}
.sw-track.on{background:rgba(168,85,247,0.6)}
.sw-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;background:#fff;border-radius:50%;transition:transform .2s;box-shadow:0 1px 4px rgba(0,0,0,0.3)}
.sw-track.on .sw-thumb{transform:translateX(16px)}
.int-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;animation:slideDown .25s ease}
@keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
.int-type-tabs{display:flex;gap:6px;margin-bottom:14px}
.itt{flex:1;padding:8px;border-radius:8px;font-size:11px;font-weight:500;text-align:center;cursor:pointer;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.03);color:rgba(255,255,255,0.35);transition:all .2s;font-family:'DM Sans',sans-serif}
.itt.active{background:rgba(168,85,247,0.1);border-color:rgba(168,85,247,0.25);color:#a855f7}
.loan-summary{background:linear-gradient(145deg,rgba(168,85,247,0.08),rgba(168,85,247,0.03));border:1px solid rgba(168,85,247,0.18);border-radius:14px;padding:20px;margin-bottom:16px;flex:1}
.ls-title{font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:rgba(168,85,247,0.7);font-weight:500;margin-bottom:16px;display:flex;align-items:center;gap:6px}
.ls-title::before{content:'';width:16px;height:1px;background:linear-gradient(90deg,#a855f7,transparent)}
.ls-main{text-align:center;padding:14px 0 18px;border-bottom:1px solid rgba(255,255,255,0.05);margin-bottom:16px}
.ls-main-label{font-size:11px;color:rgba(255,255,255,0.3);margin-bottom:6px;text-transform:uppercase;letter-spacing:1px}
.ls-main-val{font-family:'Playfair Display',serif;font-size:38px;font-weight:700;background:linear-gradient(135deg,#a855f7,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1}
.ls-main-sub{font-size:12px;color:rgba(255,255,255,0.3);margin-top:6px}
.ls-rows{display:flex;flex-direction:column;gap:10px}
.ls-row{display:flex;align-items:center;justify-content:space-between;font-size:13px}
.ls-row-label{color:rgba(255,255,255,0.4);display:flex;align-items:center;gap:6px}
.ls-row-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.ls-row-val{font-weight:600;color:#fff}
.ls-bar{height:5px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden;margin:12px 0 4px}
.ls-bar-fill{height:100%;border-radius:3px;transition:width .5s ease}
.ls-bar-legend{display:flex;gap:14px;font-size:11px;color:rgba(255,255,255,0.35)}
.ls-bar-leg-dot{width:8px;height:8px;border-radius:2px;flex-shrink:0}
.emi-box{background:rgba(200,165,90,0.07);border:1px solid rgba(200,165,90,0.18);border-radius:12px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.emi-label{font-size:12px;color:rgba(255,255,255,0.4)}
.emi-sub{font-size:11px;color:rgba(255,255,255,0.25);margin-top:2px}
.emi-val{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#c8a55a}
.ls-placeholder{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;color:rgba(255,255,255,0.2);padding:30px}
.ls-placeholder-icon{font-size:36px;opacity:.3}
.ls-placeholder-text{font-size:13px;line-height:1.6}
.md-footer{padding:16px 28px 24px;display:flex;gap:10px;border-top:1px solid rgba(255,255,255,0.05)}
.bfl{flex:1;justify-content:center;padding:13px;border-radius:10px}
.bo{background:none;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.5);font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .2s;font-size:13px;font-weight:500}
.bo:hover{border-color:rgba(255,255,255,0.2);color:#fff}
.confirm-step{position:absolute;inset:0;background:#0d1220;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;animation:fi .25s ease;z-index:5}
.confirm-icon{font-size:48px;margin-bottom:16px}
.confirm-title{font-family:'Playfair Display',serif;font-size:24px;font-weight:700;color:#fff;margin-bottom:10px}
.confirm-sub{font-size:14px;color:rgba(255,255,255,0.4);line-height:1.7;max-width:380px;margin-bottom:28px}
.confirm-actions{display:flex;gap:12px}
.btn-confirm{padding:13px 28px;border-radius:12px;font-size:14px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;border:none;transition:all .2s}
.btn-confirm-yes{background:linear-gradient(135deg,#a855f7,#c084fc);color:#fff;box-shadow:0 6px 22px rgba(168,85,247,0.3)}
.btn-confirm-yes:hover{transform:translateY(-1px);box-shadow:0 10px 28px rgba(168,85,247,0.4)}
.btn-confirm-no{background:rgba(255,255,255,0.05);color:rgba(255,255,255,0.6);border:1px solid rgba(255,255,255,0.1)}
.modal-error{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.18);border-radius:10px;padding:10px 14px;font-size:13px;color:#f87171;margin:0 28px 14px}
`

function calcSimple(principal, ratePercent, tenureMonths) {
  const interest = principal * (ratePercent/100) * (tenureMonths/12)
  const total    = principal + interest
  const emi      = total / tenureMonths
  return { interest:Math.round(interest), total:Math.round(total), emi:Math.round(emi) }
}

function calcCompound(principal, ratePercent, tenureMonths) {
  const r     = ratePercent/100/12
  const n     = tenureMonths
  const total = principal * Math.pow(1+r, n)
  const interest = total - principal
  const emi   = (principal * r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1)
  return { interest:Math.round(interest), total:Math.round(total), emi:Math.round(isFinite(emi)?emi:total/n) }
}

function LoanSummary({ principal, rate, tenure, intType }) {
  const p = parseFloat(principal)||0, r = parseFloat(rate)||0, t = parseInt(tenure)||0
  const hasData = p>0 && r>0 && t>0
  const calc = useMemo(() => {
    if (!hasData) return null
    return intType==="compound" ? calcCompound(p,r,t) : calcSimple(p,r,t)
  }, [p,r,t,intType,hasData])

  if (!hasData) return (
    <div className="ls-placeholder">
      <div className="ls-placeholder-icon">📊</div>
      <div className="ls-placeholder-text">Enter loan amount, interest rate and tenure to see a live breakdown</div>
    </div>
  )
  const principalPct = calc ? (p/calc.total)*100 : 0
  const interestPct  = calc ? (calc.interest/calc.total)*100 : 0
  return (
    <>
      <div className="loan-summary">
        <div className="ls-title">Loan Breakdown</div>
        <div className="ls-main">
          <div className="ls-main-label">Total Repayable Amount</div>
          <div className="ls-main-val">₹{calc.total.toLocaleString("en-IN")}</div>
          <div className="ls-main-sub">{intType==="compound"?"Compound":"Simple"} interest · {t} months</div>
        </div>
        <div className="ls-rows">
          <div className="ls-row"><span className="ls-row-label"><span className="ls-row-dot" style={{background:"#c8a55a"}}/>Principal</span><span className="ls-row-val" style={{color:"#c8a55a"}}>₹{p.toLocaleString("en-IN")}</span></div>
          <div className="ls-row"><span className="ls-row-label"><span className="ls-row-dot" style={{background:"#a855f7"}}/>Total Interest</span><span className="ls-row-val" style={{color:"#a855f7"}}>₹{calc.interest.toLocaleString("en-IN")}</span></div>
          <div className="ls-row"><span className="ls-row-label"><span className="ls-row-dot" style={{background:"rgba(255,255,255,0.2)"}}/>Interest Rate</span><span className="ls-row-val">{r}% / year</span></div>
        </div>
        <div className="ls-bar" style={{marginTop:14}}>
          <div style={{display:"flex",height:"100%"}}>
            <div className="ls-bar-fill" style={{width:`${principalPct}%`,background:"#c8a55a"}}/>
            <div className="ls-bar-fill" style={{width:`${interestPct}%`,background:"#a855f7"}}/>
          </div>
        </div>
        <div className="ls-bar-legend">
          <span style={{display:"flex",alignItems:"center",gap:5}}><span className="ls-bar-leg-dot" style={{background:"#c8a55a"}}/>Principal {principalPct.toFixed(0)}%</span>
          <span style={{display:"flex",alignItems:"center",gap:5}}><span className="ls-bar-leg-dot" style={{background:"#a855f7"}}/>Interest {interestPct.toFixed(0)}%</span>
        </div>
      </div>
      <div className="emi-box">
        <div><div className="emi-label">Monthly EMI</div><div className="emi-sub">Over {t} months</div></div>
        <div className="emi-val">₹{calc.emi.toLocaleString("en-IN")}</div>
      </div>
    </>
  )
}

function ConfirmScreen({ calc, principal, onConfirm, onBack }) {
  return (
    <div className="confirm-step">
      <div className="confirm-icon">💼</div>
      <div className="confirm-title">Confirm Loan Terms</div>
      <div className="confirm-sub">
        The customer agrees to borrow <strong style={{color:"#c8a55a"}}>₹{Number(principal).toLocaleString("en-IN")}</strong> and
        repay a total of <strong style={{color:"#a855f7"}}>₹{calc.total.toLocaleString("en-IN")}</strong> over {calc.tenure} months at <strong style={{color:"#fff"}}>₹{calc.emi.toLocaleString("en-IN")}/month</strong> EMI.
      </div>
      <div className="confirm-actions">
        <button className="btn-confirm btn-confirm-no" onClick={onBack}>← Revise</button>
        <button className="btn-confirm btn-confirm-yes" onClick={onConfirm}>✓ Customer Agrees — Save</button>
      </div>
    </div>
  )
}

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [customers,    setCustomers]    = useState([])
  const [open,         setOpen]         = useState(false)
  const [filter,       setFilter]       = useState("ALL")
  const [loading,      setLoading]      = useState(true)
  const [saving,       setSaving]       = useState(false)
  const [error,        setError]        = useState("")
  const [modalError,   setModalError]   = useState("")

  const [type,        setType]        = useState("CREDIT")
  const [customerId,  setCustomerId]  = useState("")
  const [amount,      setAmount]      = useState("")
  const [description, setDescription] = useState("")
  const [useInterest, setUseInterest] = useState(false)
  const [intRate,     setIntRate]     = useState("")
  const [tenure,      setTenure]      = useState("")
  const [intType,     setIntType]     = useState("simple")
  const [confirming,  setConfirming]  = useState(false)

  const fetchAll = () => {
    setLoading(true)
    Promise.all([
      api.get("/customers"),
      api.get("/transactions"),
    ]).then(([c, t]) => {
      setCustomers(c.data)
      setTransactions(t.data)
      setError("")
    }).catch(() => setError("Failed to load data. Please refresh."))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  const resetForm = () => {
    setType("CREDIT"); setCustomerId(""); setAmount(""); setDescription("")
    setUseInterest(false); setIntRate(""); setTenure(""); setIntType("simple")
    setConfirming(false); setModalError("")
  }

  const closeModal = () => { setOpen(false); resetForm() }

  const liveCalc = useMemo(() => {
    const p=parseFloat(amount)||0, r=parseFloat(intRate)||0, t=parseInt(tenure)||0
    if (!p||!r||!t) return null
    const res = intType==="compound" ? calcCompound(p,r,t) : calcSimple(p,r,t)
    return { ...res, tenure:t }
  }, [amount, intRate, tenure, intType])

  const handleSaveClick = () => {
    if (!customerId) return setModalError("Please select a customer")
    if (!amount || parseFloat(amount) <= 0) return setModalError("Please enter a valid amount")
    if (useInterest && liveCalc && (type==="CREDIT"||type==="LOAN")) {
      setConfirming(true)
      return
    }
    doSave()
  }

  const doSave = async () => {
    setSaving(true)
    setModalError("")
    const isLoan = useInterest && liveCalc
    const finalType = type==="LOAN" ? "CREDIT" : type

    const payload = {
      customer:        { id: Number(customerId) },
      amount:          isLoan ? liveCalc.total : parseFloat(amount),
      type:            finalType,
      description:     description.trim() || (isLoan ? `Loan @ ${intRate}% for ${tenure} months` : "Shop transaction"),
      date:            new Date().toISOString().split("T")[0],
      // Loan-specific fields — backend stores these in proper columns now
      ...(isLoan && {
        principalAmount: parseFloat(amount),
        interestRate:    parseFloat(intRate),
        tenureMonths:    parseInt(tenure),
        emi:             liveCalc.emi,
        interestType:    intType,
        totalInterest:   liveCalc.interest,
      }),
    }

    try {
      await api.post("/transactions", payload)
      closeModal()
      fetchAll()
    } catch (err) {
      setModalError(err.response?.data?.message || "Failed to save transaction")
      setConfirming(false)
    } finally {
      setSaving(false)
    }
  }

  const del = async (id) => {
    try {
      await api.delete(`/transactions/${id}`)
      fetchAll()
    } catch {
      setError("Failed to delete transaction")
    }
  }

  const filtered = transactions.filter(t => filter==="ALL" || t.type===filter)
  const showLoanPanel = useInterest && (type==="CREDIT"||type==="LOAN")

  return (
    <>
      <style>{css}</style>
      <div className="pr">
        <div className="ph">
          <div>
            <div className="pt">Transactions <span className="cbadge">{transactions.length}</span></div>
            <div className="ps">All credit, payment and loan records</div>
          </div>
          <button className="btn bg" onClick={() => setOpen(true)}>+ Add Transaction</button>
        </div>

        <div className="filters">
          {[["ALL","All","fa"],["CREDIT","💳 Credit","fc2"],["PAYMENT","✓ Payments","fp"]].map(([v,l,c]) => (
            <button key={v} className={`fc ${filter===v?c:""}`} onClick={() => setFilter(v)}>{l}</button>
          ))}
        </div>

        {error && <div className="error-banner">⚠ {error}</div>}

        <div className="tw">
          <table>
            <thead>
              <tr><th>ID</th><th>Customer</th><th>Type</th><th>Amount</th><th>Details</th><th>Date</th><th>Action</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7}><div className="loading-state"><div className="loading-spin"/>Loading transactions...</div></td></tr>
              ) : filtered.length===0 ? (
                <tr><td colSpan={7}><div className="es"><div style={{fontSize:28,marginBottom:8}}>⇄</div>No transactions found</div></td></tr>
              ) : filtered.map(t => {
                const isLoan = t.interestRate != null
                return (
                  <tr key={t.id}>
                    <td><span className="idb">#{t.id}</span></td>
                    <td>
                      <div className="cc">
                        <div className="ca">{t.customer?.name?.[0]||"?"}</div>
                        <span style={{color:"#fff",fontWeight:500}}>{t.customer?.name||"—"}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`tb ${t.type==="CREDIT"?(isLoan?"tln":"tc"):"tpy"}`}>
                        {t.type==="CREDIT"?(isLoan?"💼 Loan":"💳 Credit"):"✓ Payment"}
                      </span>
                    </td>
                    <td>
                      <span className={t.type==="CREDIT"?(isLoan?"al":"ac"):"ap"}>
                        {t.type==="CREDIT"?"+":"-"}₹{Number(t.amount).toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td style={{fontSize:12,color:"rgba(255,255,255,0.3)",maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                      {isLoan
                        ? <span className="int-badge">% {t.interestRate}% · ₹{Number(t.emi||0).toLocaleString("en-IN")}/mo</span>
                        : (t.description||"—")}
                    </td>
                    <td style={{color:"rgba(255,255,255,0.35)",fontSize:13}}>{t.date||"—"}</td>
                    <td><button className="db" onClick={() => del(t.id)}>🗑</button></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {open && (
          <div className="mo" onClick={closeModal}>
            <div className="md" onClick={e => e.stopPropagation()}
              style={{ width:showLoanPanel?780:460 }}>

              <button className="mc" onClick={closeModal}>✕</button>

              {confirming && liveCalc && (
                <ConfirmScreen calc={liveCalc} principal={amount} onBack={() => setConfirming(false)} onConfirm={doSave} />
              )}

              <div className="md-header">
                <div className="mdt">Add Transaction</div>
                <div className="mds">Record a credit, payment, or loan with interest</div>
              </div>

              {modalError && <div className="modal-error">⚠ {modalError}</div>}

              <div className="md-body" style={{ gridTemplateColumns:showLoanPanel?"1fr 1fr":"1fr" }}>
                <div className="md-left">
                  <div className="fg">
                    <label className="fl">Transaction Type</label>
                    <div className="ttog">
                      <button className={`to ${type==="CREDIT"?"sc":""}`}  onClick={() => { setType("CREDIT");  setUseInterest(false) }}>💳 Credit</button>
                      <button className={`to ${type==="PAYMENT"?"sp":""}`} onClick={() => { setType("PAYMENT"); setUseInterest(false) }}>✓ Payment</button>
                      <button className={`to ${type==="LOAN"?"sloan":""}`} onClick={() => { setType("LOAN");    setUseInterest(true)  }}>💼 Loan</button>
                    </div>
                  </div>

                  <div className="fg">
                    <label className="fl">Customer</label>
                    <select className="fsel" value={customerId} onChange={e => { setCustomerId(e.target.value); setModalError("") }}>
                      <option value="">— Select customer —</option>
                      {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>

                  <div className="fg">
                    <label className="fl">Principal Amount (₹)</label>
                    <input type="number" className="fi2" placeholder="e.g. 10000" value={amount} onChange={e => { setAmount(e.target.value); setModalError("") }} />
                  </div>

                  <div className="fg">
                    <label className="fl">Description (optional)</label>
                    <input className="fi2" placeholder="e.g. Monthly supply payment" value={description} onChange={e => setDescription(e.target.value)} />
                  </div>

                  {(type==="CREDIT"||type==="LOAN") && (
                    <div className="int-toggle-row" onClick={() => setUseInterest(v => !v)}>
                      <span className="int-toggle-label"><span>%</span> Add Interest &amp; Tenure <span style={{fontSize:11,color:"rgba(255,255,255,0.25)"}}>— optional</span></span>
                      <div className={`sw-track ${useInterest?"on":""}`}><div className="sw-thumb"/></div>
                    </div>
                  )}

                  {useInterest && (
                    <>
                      <div className="fg">
                        <label className="fl">Interest Type</label>
                        <div className="int-type-tabs">
                          <button className={`itt ${intType==="simple"?"active":""}`}   onClick={() => setIntType("simple")}>Simple Interest</button>
                          <button className={`itt ${intType==="compound"?"active":""}`} onClick={() => setIntType("compound")}>Compound (Monthly)</button>
                        </div>
                      </div>
                      <div className="int-fields">
                        <div className="fg" style={{marginBottom:0}}>
                          <label className="fl">Rate (% / year)</label>
                          <input type="number" className="fi2" placeholder="e.g. 12" value={intRate} onChange={e => setIntRate(e.target.value)} />
                        </div>
                        <div className="fg" style={{marginBottom:0}}>
                          <label className="fl">Tenure (months)</label>
                          <input type="number" className="fi2" placeholder="e.g. 12" value={tenure} onChange={e => setTenure(e.target.value)} />
                        </div>
                      </div>
                      {liveCalc && (
                        <div style={{padding:"10px 14px",background:"rgba(200,165,90,0.06)",border:"1px solid rgba(200,165,90,0.15)",borderRadius:10,fontSize:12,color:"rgba(255,255,255,0.45)",marginBottom:4}}>
                          Saved to ledger: <strong style={{color:"#c8a55a",fontSize:14,marginLeft:6}}>₹{liveCalc.total.toLocaleString("en-IN")}</strong>
                          <span style={{marginLeft:6,color:"rgba(255,255,255,0.25)"}}>(total repayable)</span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {showLoanPanel && (
                  <div className="md-right">
                    <LoanSummary principal={amount} rate={intRate} tenure={tenure} intType={intType} />
                  </div>
                )}
              </div>

              <div className="md-footer">
                <button className="btn bo bfl" onClick={closeModal}>Cancel</button>
                <button
                  className="btn bg bfl"
                  style={{ border:"none", opacity:(!customerId||!amount||saving)?0.5:1 }}
                  onClick={handleSaveClick}
                  disabled={!customerId||!amount||saving}>
                  {saving ? "Saving..." : useInterest&&liveCalc ? "Review & Confirm →" : "Save Transaction"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}