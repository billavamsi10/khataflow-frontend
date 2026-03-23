import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import api from "../api"

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
.dash-root{min-height:100vh;background:#07090f;font-family:'DM Sans',sans-serif;color:#fff;position:relative;overflow:hidden}
.blob-wrap{position:fixed;top:0;right:0;width:55vw;height:100vh;pointer-events:none;z-index:0;overflow:hidden}
.blob1{position:absolute;top:-60px;right:-80px;width:480px;height:580px;background:linear-gradient(145deg,#d4732a 0%,#e8944a 30%,#c8611a 60%,#9a4510 100%);border-radius:44% 56% 38% 62%/52% 44% 56% 48%;opacity:.9;animation:morphBlob1 8s ease-in-out infinite;box-shadow:inset -30px -30px 60px rgba(0,0,0,.3),inset 20px 20px 40px rgba(255,180,80,.15)}
.blob2{position:absolute;top:220px;right:160px;width:200px;height:200px;background:linear-gradient(135deg,#c8611a,#e8944a);border-radius:50%;opacity:.85;animation:morphBlob2 6s ease-in-out infinite 1s}
.blob3{position:absolute;top:80px;right:390px;width:80px;height:80px;background:linear-gradient(135deg,#d4832a,#f0a050);border-radius:50%;opacity:.7;animation:floatDot 4s ease-in-out infinite .5s}
.blob4{position:absolute;top:380px;right:50px;width:50px;height:50px;background:linear-gradient(135deg,#b85510,#d4732a);border-radius:50%;opacity:.6;animation:floatDot 5s ease-in-out infinite 2s}
.blob5{position:absolute;top:300px;right:320px;width:30px;height:30px;background:rgba(200,130,60,.5);border-radius:50%;animation:floatDot 3.5s ease-in-out infinite 1.5s}
.blob-lines{position:absolute;top:40px;right:60px;width:340px;height:360px;background-image:repeating-linear-gradient(-45deg,rgba(255,255,255,.06) 0px,rgba(255,255,255,.06) 1px,transparent 1px,transparent 12px);border-radius:44% 56% 38% 62%/52% 44% 56% 48%;animation:morphBlob1 8s ease-in-out infinite;pointer-events:none}
.sparkle{position:absolute;border-radius:50%;background:rgba(255,255,255,.8);animation:twinkle 2s ease-in-out infinite}
@keyframes morphBlob1{0%,100%{border-radius:44% 56% 38% 62%/52% 44% 56% 48%}33%{border-radius:56% 44% 60% 40%/44% 58% 42% 56%}66%{border-radius:38% 62% 44% 56%/60% 36% 64% 40%}}
@keyframes morphBlob2{0%,100%{border-radius:50%;transform:scale(1)}50%{border-radius:44% 56% 52% 48%;transform:scale(1.06)}}
@keyframes floatDot{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes twinkle{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:1;transform:scale(1.4)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.dash-content{position:relative;z-index:1;padding:48px 60px;max-width:940px}
.dash-eyebrow{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:2px;color:#c8a55a;margin-bottom:14px;animation:fadeUp .5s ease both}
.dash-eyebrow::before{content:'';width:24px;height:1px;background:linear-gradient(90deg,#c8a55a,transparent)}
.dash-headline{font-family:'Playfair Display',serif;font-size:58px;font-weight:700;color:#fff;line-height:1.1;margin-bottom:18px;animation:fadeUp .5s ease both .1s}
.dash-headline span{background:linear-gradient(90deg,#c8a55a,#e8c87a,#d4a060);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.dash-body{font-size:15px;color:rgba(255,255,255,.4);line-height:1.7;max-width:460px;margin-bottom:36px;animation:fadeUp .5s ease both .2s}
.dash-ctas{display:flex;gap:12px;margin-bottom:48px;animation:fadeUp .5s ease both .3s}
.btn-primary{display:flex;align-items:center;gap:8px;padding:13px 24px;background:linear-gradient(135deg,#c8a55a,#e8c87a);border:none;border-radius:12px;color:#07090f;font-size:14px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .25s;box-shadow:0 8px 28px rgba(200,165,90,.28)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(200,165,90,.4)}
.btn-outline{display:flex;align-items:center;gap:8px;padding:13px 24px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:12px;color:rgba(255,255,255,.7);font-size:14px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .25s}
.btn-outline:hover{background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.18)}
.chart-section{animation:fadeUp .5s ease both .4s;display:flex;align-items:center;gap:40px}
.donut-wrap{position:relative;flex-shrink:0}
.donut-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;transition:all .3s ease}
.dc-label{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:rgba(255,255,255,.35);margin-bottom:4px}
.dc-value{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:#fff;line-height:1}
.dc-sub{font-size:11px;color:rgba(255,255,255,.3);margin-top:3px}
.donut-svg path{transition:transform .3s cubic-bezier(.34,1.56,.64,1),opacity .3s ease;cursor:pointer}
.donut-svg path.hovered{filter:brightness(1.2)}
.chart-legend{flex:1;display:flex;flex-direction:column;gap:10px}
.legend-item{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.05);background:rgba(255,255,255,.02);cursor:pointer;transition:all .25s ease;position:relative;overflow:hidden}
.legend-item.active,.legend-item:hover{transform:translateX(4px)}
.legend-item.active{border-color:rgba(255,255,255,.1)}
.legend-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}
.legend-label{font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:1px;color:rgba(255,255,255,.45);flex:1;transition:color .2s}
.legend-item.active .legend-label,.legend-item:hover .legend-label{color:#fff}
.legend-val{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:#fff;transition:all .25s}
.legend-detail{max-height:0;overflow:hidden;transition:max-height .35s ease,opacity .3s ease;opacity:0;font-size:12px;color:rgba(255,255,255,.35);padding-left:22px;margin-top:0}
.legend-item.active .legend-detail{max-height:120px;opacity:1;margin-top:-4px}
.detail-row{display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.detail-row:last-child{border-bottom:none}
.detail-key{color:rgba(255,255,255,.35)}
.detail-val{font-weight:600;font-size:13px}
.legend-bar{height:2px;background:rgba(255,255,255,.06);border-radius:1px;margin-top:6px;overflow:hidden}
.legend-bar-fill{height:100%;border-radius:1px;transition:width .6s cubic-bezier(.34,1.1,.64,1)}
.gradient-fade{position:fixed;bottom:0;left:0;right:0;height:100px;background:linear-gradient(transparent,#07090f);pointer-events:none;z-index:0}
.dash-footer{position:fixed;bottom:0;left:0;padding:18px 60px;display:flex;gap:28px;z-index:2;font-size:12px;color:rgba(255,255,255,.2)}
.dash-footer a{color:inherit;text-decoration:none;transition:color .2s}
.dash-footer a:hover{color:rgba(255,255,255,.5)}
.loading-state{display:flex;align-items:center;justify-content:center;padding:60px;color:rgba(255,255,255,.3);font-size:14px;gap:12px}
.loading-spin{width:18px;height:18px;border:2px solid rgba(255,255,255,.1);border-top-color:rgba(200,165,90,.6);border-radius:50%;animation:sp .8s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.error-state{padding:16px 20px;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.18);border-radius:12px;font-size:13px;color:#f87171;margin-bottom:20px}
`

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)]
}

function arcPath(cx, cy, r, inner, startDeg, endDeg) {
  const large = endDeg - startDeg > 180 ? 1 : 0
  const [x1, y1] = polar(cx, cy, r, startDeg)
  const [x2, y2] = polar(cx, cy, r, endDeg)
  const [x3, y3] = polar(cx, cy, inner, endDeg)
  const [x4, y4] = polar(cx, cy, inner, startDeg)
  return `M${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} L${x3},${y3} A${inner},${inner} 0 ${large},0 ${x4},${y4} Z`
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16)
  const g = parseInt(hex.slice(3,5),16)
  const b = parseInt(hex.slice(5,7),16)
  return `${r},${g},${b}`
}

function DonutChart({ stats }) {
  const [hovered, setHovered] = useState(null)
  const navigate = useNavigate()

  const credit      = stats.totalCredit    || 0
  const payment     = stats.totalPayment   || 0
  const outstanding = Math.max(credit - payment, 0)
  const customers   = stats.totalCustomers || 0
  const total       = credit + payment + outstanding + (customers * 100) || 1

  const sectors = [
    { id:"customers", label:"Customers",   value:customers,   displayVal:customers,                          unit:"",        color:"#22c55e", glow:"rgba(34,197,94,0.3)",   pct:Math.max((customers*100)/total*100,3), details:[{k:"Total accounts",v:customers},{k:"Navigate",v:"→ Customers"}],   nav:"/customers" },
    { id:"credit",    label:"Credit Given",value:credit,      displayVal:`₹${(credit/1000).toFixed(1)}k`,   unit:"udhar",   color:"#c8a55a", glow:"rgba(200,165,90,0.3)",  pct:Math.max(credit/total*100,3),          details:[{k:"Total issued",v:`₹${credit.toLocaleString("en-IN")}`},{k:"Navigate",v:"→ Transactions"}], nav:"/transactions" },
    { id:"payment",   label:"Recovered",   value:payment,     displayVal:`₹${(payment/1000).toFixed(1)}k`,  unit:"received",color:"#3b82f6", glow:"rgba(59,130,246,0.3)",  pct:Math.max(payment/total*100,3),         details:[{k:"Total received",v:`₹${payment.toLocaleString("en-IN")}`},{k:"Recovery rate",v:credit>0?`${((payment/credit)*100).toFixed(0)}%`:"—"}], nav:"/transactions" },
    { id:"outstanding",label:"Outstanding",value:outstanding, displayVal:`₹${(outstanding/1000).toFixed(1)}k`,unit:"pending",color:"#ef4444",glow:"rgba(239,68,68,0.3)",   pct:Math.max(outstanding/total*100,3),     details:[{k:"Pending",v:`₹${outstanding.toLocaleString("en-IN")}`},{k:"% unrecovered",v:credit>0?`${((outstanding/credit)*100).toFixed(0)}%`:"—"}], nav:"/transactions" },
  ]

  const sumPct = sectors.reduce((a,s) => a+s.pct, 0)
  const norm   = sectors.map(s => ({ ...s, pct:(s.pct/sumPct)*360 }))
  let cursor = -10
  const arced = norm.map(s => {
    const start = cursor + 1
    const end   = cursor + s.pct - 1
    cursor += s.pct
    return { ...s, start, end }
  })

  const cx=130, cy=130, R=115, r=72
  const hov = hovered ? arced.find(s => s.id === hovered) : null
  const center = hov
    ? { label:hov.label, value:hov.displayVal, sub:hov.unit }
    : { label:"Total flow", value:`₹${((credit+payment)/1000).toFixed(1)}k`, sub:"all activity" }

  return (
    <div className="chart-section">
      <div className="donut-wrap" style={{ width:cx*2, height:cy*2 }}>
        <svg className="donut-svg" width={cx*2} height={cy*2} style={{ overflow:"visible" }}>
          <circle cx={cx} cy={cy} r={R+8} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="16" />
          {arced.map(s => {
            const isHov = hovered === s.id
            const midAngle = (s.start+s.end)/2
            const rad = ((midAngle-90)*Math.PI)/180
            const dx = isHov ? Math.cos(rad)*10 : 0
            const dy = isHov ? Math.sin(rad)*10 : 0
            return (
              <path key={s.id} d={arcPath(cx,cy,R,r,s.start,s.end)} fill={s.color}
                className={isHov?"hovered":""}
                style={{ transform:`translate(${dx}px,${dy}px)`, opacity:hovered&&!isHov?0.35:1, filter:isHov?`drop-shadow(0 0 12px ${s.glow})`:"none" }}
                onMouseEnter={() => setHovered(s.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => navigate(s.nav)} />
            )
          })}
          <circle cx={cx} cy={cy} r={r-1} fill="#07090f" />
          {[0,90,180,270].map(a => {
            const [x1,y1]=polar(cx,cy,R+14,a), [x2,y2]=polar(cx,cy,R+20,a)
            return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeLinecap="round"/>
          })}
        </svg>
        <div className="donut-center">
          <div className="dc-label" style={{ color:hov?hov.color:"rgba(255,255,255,0.35)" }}>{center.label}</div>
          <div className="dc-value">{center.value}</div>
          <div className="dc-sub">{center.sub}</div>
        </div>
      </div>

      <div className="chart-legend">
        {arced.map(s => {
          const isActive = hovered === s.id
          const pctOfFull = sumPct > 0 ? (s.pct/360*100) : 25
          return (
            <div key={s.id}
              className={`legend-item ${isActive?"active":""}`}
              style={{ background:isActive?`rgba(${hexToRgb(s.color)},0.07)`:undefined, borderColor:isActive?`rgba(${hexToRgb(s.color)},0.2)`:undefined }}
              onMouseEnter={() => setHovered(s.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => navigate(s.nav)}>
              <div className="legend-dot" style={{ background:s.color, boxShadow:isActive?`0 0 8px ${s.color}`:"none" }} />
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span className="legend-label">{s.label}</span>
                  <span className="legend-val" style={{ color:s.color }}>{s.displayVal}</span>
                </div>
                <div className="legend-bar">
                  <div className="legend-bar-fill" style={{ width:`${pctOfFull}%`, background:s.color }} />
                </div>
                <div className="legend-detail">
                  {s.details.map(d => (
                    <div className="detail-row" key={d.k}>
                      <span className="detail-key">{d.k}</span>
                      <span className="detail-val" style={{ color:s.color }}>{d.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [stats, setStats]     = useState({ totalCustomers:0, totalCredit:0, totalPayment:0 })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState("")
  const navigate              = useNavigate()

  useEffect(() => {
    setLoading(true)
    api.get("/dashboard")
      .then(r => { setStats(r.data); setError("") })
      .catch(() => setError("Failed to load dashboard data. Please refresh."))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <style>{css}</style>
      <div className="dash-root">
        <div className="blob-wrap">
          <div className="blob1"/><div className="blob2"/><div className="blob3"/>
          <div className="blob4"/><div className="blob5"/><div className="blob-lines"/>
          {[[120,60,5],[280,140,4],[380,90,3],[460,200,5],[500,340,4],[200,300,3],[340,420,4]].map(([x,y,s],i)=>(
            <div key={i} className="sparkle" style={{left:x,top:y,width:s,height:s,animationDelay:`${i*0.4}s`}}/>
          ))}
        </div>

        <div className="dash-content">
          <div className="dash-eyebrow">KhataFlow Dashboard</div>
          <h1 className="dash-headline">Your Business<br /><span>Ledger</span><br />at a Glance.</h1>
          <p className="dash-body">Track every credit, payment and customer from one elegant dashboard. Hover each segment for a live breakdown.</p>

          <div className="dash-ctas">
            <button className="btn-primary" onClick={() => navigate("/transactions")}>₹ Add Transaction</button>
            <button className="btn-outline" onClick={() => navigate("/customers")}>👥 Manage Customers</button>
          </div>

          {error && <div className="error-state">⚠ {error}</div>}
          {loading
            ? <div className="loading-state"><div className="loading-spin"/>Loading your data...</div>
            : <DonutChart stats={stats} />
          }
        </div>

        <div className="gradient-fade"/>
        <div className="dash-footer">
          <a href="#">Legal</a><a href="#">Privacy</a><a href="#">About</a>
        </div>
      </div>
    </>
  )
}