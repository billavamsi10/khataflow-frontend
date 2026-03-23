import { useEffect, useState } from "react"
import api from "../api"

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');
.pr{min-height:100vh;background:#07090f;font-family:'DM Sans',sans-serif;color:#fff;padding:40px 48px}
.ph{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:28px}
.pt{font-family:'Playfair Display',serif;font-size:30px;font-weight:700;color:#fff;margin-bottom:4px}
.ps{font-size:13px;color:rgba(255,255,255,0.35)}
.ha{display:flex;gap:10px;align-items:center}
.sw{position:relative}
.si{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:14px;color:rgba(255,255,255,0.3);pointer-events:none}
.sinp{padding:9px 14px 9px 34px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:10px;color:#fff;font-size:13px;font-family:'DM Sans',sans-serif;outline:none;width:200px;transition:all .2s}
.sinp::placeholder{color:rgba(255,255,255,0.2)}
.sinp:focus{border-color:rgba(200,165,90,0.4);background:rgba(200,165,90,0.04)}
.btn{display:flex;align-items:center;gap:7px;padding:9px 16px;border-radius:10px;font-size:13px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;border:none;transition:all .2s}
.bg{background:linear-gradient(135deg,#c8a55a,#e8c87a);color:#07090f;box-shadow:0 4px 18px rgba(200,165,90,0.22)}
.bg:hover{transform:translateY(-1px);box-shadow:0 8px 26px rgba(200,165,90,0.35)}
.bd{background:rgba(239,68,68,0.09);color:#ef4444;border:1px solid rgba(239,68,68,0.18)}
.bd:hover{background:rgba(239,68,68,0.16)}
.tw{background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:16px;overflow:hidden}
table{width:100%;border-collapse:collapse}
th{padding:13px 20px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:1.2px;color:rgba(255,255,255,0.3);font-weight:500;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(255,255,255,0.05)}
td{padding:15px 20px;font-size:14px;color:rgba(255,255,255,0.7);border-bottom:1px solid rgba(255,255,255,0.03);transition:background .15s}
tr:last-child td{border-bottom:none}
tbody tr:hover td{background:rgba(200,165,90,0.03);color:#fff}
.cc{display:flex;align-items:center;gap:11px}
.ca{width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,rgba(200,165,90,0.2),rgba(200,165,90,0.07));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:#c8a55a;flex-shrink:0;text-transform:uppercase}
.idb{font-size:12px;color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.04);padding:3px 7px;border-radius:4px;font-family:monospace}
.bp{display:inline-flex;align-items:center;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:500}
.bpos{background:rgba(239,68,68,0.09);color:#ef4444;border:1px solid rgba(239,68,68,0.14)}
.bzero{background:rgba(34,197,94,0.09);color:#22c55e;border:1px solid rgba(34,197,94,0.14)}
.bneg{background:rgba(168,85,247,0.09);color:#a855f7;border:1px solid rgba(168,85,247,0.14)}
.mo{position:fixed;inset:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:2000;backdrop-filter:blur(4px);animation:fi .2s ease}
@keyframes fi{from{opacity:0}to{opacity:1}}
.md{background:#0f1320;border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:32px;width:420px;animation:su .3s ease;position:relative}
@keyframes su{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.mdt{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#fff;margin-bottom:6px}
.mds{font-size:13px;color:rgba(255,255,255,0.35);margin-bottom:26px}
.mc{position:absolute;top:18px;right:18px;width:30px;height:30px;border-radius:7px;background:rgba(255,255,255,0.05);border:none;color:rgba(255,255,255,0.5);cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;transition:all .2s}
.mc:hover{background:rgba(255,255,255,0.1);color:#fff}
.fg{margin-bottom:16px}
.fl{display:block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:1.2px;color:rgba(255,255,255,0.38);margin-bottom:6px}
.fi2{width:100%;padding:12px 14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:10px;color:#fff;font-size:14px;font-family:'DM Sans',sans-serif;outline:none;transition:all .2s;box-sizing:border-box}
.fi2::placeholder{color:rgba(255,255,255,0.18)}
.fi2:focus{border-color:rgba(200,165,90,0.45);background:rgba(200,165,90,0.04);box-shadow:0 0 0 3px rgba(200,165,90,0.07)}
.fsel{width:100%;padding:12px 14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:10px;color:rgba(255,255,255,0.7);font-size:14px;font-family:'DM Sans',sans-serif;outline:none;cursor:pointer;appearance:none;transition:all .2s;box-sizing:border-box}
.fsel:focus{border-color:rgba(200,165,90,0.45);box-shadow:0 0 0 3px rgba(200,165,90,0.07)}
.fsel option{background:#1a1f2e}
.ma{display:flex;gap:9px;margin-top:6px}
.bfl{flex:1;justify-content:center;padding:13px;border-radius:10px}
.bo{background:none;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.5);font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .2s;font-size:13px;font-weight:500}
.bo:hover{border-color:rgba(255,255,255,0.2);color:#fff}
.cbadge{display:inline-flex;align-items:center;justify-content:center;background:rgba(200,165,90,0.12);color:#c8a55a;border:1px solid rgba(200,165,90,0.18);border-radius:6px;font-size:12px;font-weight:600;padding:2px 8px;margin-left:10px}
.es{text-align:center;padding:60px;color:rgba(255,255,255,0.3)}
.loading-state{text-align:center;padding:60px;color:rgba(255,255,255,0.3);font-size:14px;display:flex;align-items:center;justify-content:center;gap:10px}
.loading-spin{width:16px;height:16px;border:2px solid rgba(255,255,255,0.1);border-top-color:rgba(200,165,90,0.6);border-radius:50%;animation:sp .8s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.error-banner{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.18);border-radius:12px;padding:14px 18px;font-size:13px;color:#f87171;margin-bottom:20px;display:flex;align-items:center;gap:8px}
.modal-error{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.18);border-radius:10px;padding:10px 14px;font-size:13px;color:#f87171;margin-bottom:14px}
`

export default function Customers() {
  const [customers, setCustomers]           = useState([])
  const [search, setSearch]                 = useState("")
  const [addOpen, setAddOpen]               = useState(false)
  const [deleteOpen, setDeleteOpen]         = useState(false)
  const [name, setName]                     = useState("")
  const [phone, setPhone]                   = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState("")
  const [loading, setLoading]               = useState(true)
  const [saving, setSaving]                 = useState(false)
  const [error, setError]                   = useState("")
  const [modalError, setModalError]         = useState("")

  const fetchCustomers = () => {
    setLoading(true)
    api.get("/customers")
      .then(r => { setCustomers(r.data); setError("") })
      .catch(() => setError("Failed to load customers. Please refresh."))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchCustomers() }, [])

  const add = async () => {
    if (!name.trim()) return setModalError("Customer name is required")
    setSaving(true)
    setModalError("")
    try {
      await api.post("/customers", { name: name.trim(), phone: phone.trim(), balance: 0 })
      setAddOpen(false)
      setName("")
      setPhone("")
      fetchCustomers()
    } catch (err) {
      setModalError(err.response?.data?.message || "Failed to add customer")
    } finally {
      setSaving(false)
    }
  }

  const del = async () => {
    if (!selectedCustomer) return setModalError("Please select a customer")
    setSaving(true)
    setModalError("")
    try {
      await api.delete(`/customers/${selectedCustomer}`)
      setDeleteOpen(false)
      setSelectedCustomer("")
      fetchCustomers()
    } catch (err) {
      // Backend returns 409 CONFLICT when transactions exist
      if (err.response?.status === 409) {
        setModalError("This customer has existing transactions. Please delete their transactions first.")
      } else {
        setModalError(err.response?.data?.message || "Failed to delete customer")
      }
    } finally {
      setSaving(false)
    }
  }

  const balanceBadgeClass = (bal) => {
    if (bal > 0) return "bpos"   // owes you — red
    if (bal < 0) return "bneg"   // overpaid — purple
    return "bzero"               // settled — green
  }

  const filtered = customers.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase())
  )

  const closeAdd = () => { setAddOpen(false); setName(""); setPhone(""); setModalError("") }
  const closeDelete = () => { setDeleteOpen(false); setSelectedCustomer(""); setModalError("") }

  return (
    <>
      <style>{css}</style>
      <div className="pr">
        <div className="ph">
          <div>
            <div className="pt">Customers <span className="cbadge">{customers.length}</span></div>
            <div className="ps">Manage accounts and outstanding balances</div>
          </div>
          <div className="ha">
            <div className="sw">
              <span className="si">🔍</span>
              <input className="sinp" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn bg" onClick={() => setAddOpen(true)}>+ Add Customer</button>
            <button className="btn bd" onClick={() => setDeleteOpen(true)}>🗑 Delete</button>
          </div>
        </div>

        {error && <div className="error-banner">⚠ {error}</div>}

        <div className="tw">
          <table>
            <thead><tr><th>ID</th><th>Customer</th><th>Phone</th><th>Balance</th></tr></thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={4}><div className="loading-state"><div className="loading-spin"/>Loading customers...</div></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={4}><div className="es"><div style={{fontSize:32,marginBottom:8}}>👥</div>No customers found</div></td></tr>
              ) : filtered.map(c => (
                <tr key={c.id}>
                  <td><span className="idb">#{c.id}</span></td>
                  <td><div className="cc"><div className="ca">{c.name?.[0]||"?"}</div><span style={{fontWeight:500,color:"#fff"}}>{c.name}</span></div></td>
                  <td>{c.phone || "—"}</td>
                  <td>
                    <span className={`bp ${balanceBadgeClass(c.balance)}`}>
                      ₹{Math.abs(c.balance).toLocaleString("en-IN")}
                      {c.balance < 0 ? " (overpaid)" : ""}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Customer Modal */}
        {addOpen && (
          <div className="mo" onClick={closeAdd}>
            <div className="md" onClick={e => e.stopPropagation()}>
              <button className="mc" onClick={closeAdd}>✕</button>
              <div className="mdt">Add Customer</div>
              <div className="mds">Enter the new customer's details</div>
              {modalError && <div className="modal-error">⚠ {modalError}</div>}
              <div className="fg"><label className="fl">Full Name *</label><input className="fi2" placeholder="e.g. Ravi Sharma" value={name} onChange={e => { setName(e.target.value); setModalError("") }} /></div>
              <div className="fg"><label className="fl">Phone Number</label><input className="fi2" placeholder="+91 98765 43210" value={phone} onChange={e => setPhone(e.target.value)} /></div>
              <div className="ma">
                <button className="btn bo bfl" onClick={closeAdd}>Cancel</button>
                <button className="btn bg bfl" style={{border:"none"}} onClick={add} disabled={saving}>
                  {saving ? "Saving..." : "Save Customer"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Customer Modal */}
        {deleteOpen && (
          <div className="mo" onClick={closeDelete}>
            <div className="md" onClick={e => e.stopPropagation()}>
              <button className="mc" onClick={closeDelete}>✕</button>
              <div className="mdt">Delete Customer</div>
              <div className="mds">This action cannot be undone</div>
              {modalError && <div className="modal-error">⚠ {modalError}</div>}
              <div className="fg">
                <label className="fl">Select Customer</label>
                <select className="fsel" value={selectedCustomer} onChange={e => { setSelectedCustomer(e.target.value); setModalError("") }}>
                  <option value="">— Choose customer —</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="ma">
                <button className="btn bo bfl" onClick={closeDelete}>Cancel</button>
                <button className="btn bd bfl" style={{border:"none",justifyContent:"center"}} onClick={del} disabled={saving}>
                  {saving ? "Deleting..." : "Delete Permanently"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}