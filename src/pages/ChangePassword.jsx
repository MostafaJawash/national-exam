import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Social, SvuisShell } from '../components/Common'
import { PASSWORD_RULES, changePassword, currentUser } from '../store'

export default function ChangePassword() {
  const nav = useNavigate()
  const user = currentUser()
  const [cur, setCur] = useState('')
  const [nw, setNw] = useState('')
  const [conf, setConf] = useState('')
  const [err, setErr] = useState('')
  if (!user) return <Navigate to="/svuis" replace />

  const submit = (e) => {
    e.preventDefault()
    const m = changePassword(user.username, cur, nw, conf)
    if (m) return setErr(m)
    nav('/svuis')
  }

  return (
    <SvuisShell side={<Social />}>
      <div dir="rtl" className="cp">
        <div className="cp-expired">› Password has <u>expired</u>, you have to change it here.</div>
        <div className="cp-box">
          <div className="cp-h">▼ تعليمات</div>
          <div className="cp-in">
            <div className="cp-sub">◦ تغيير كلمة السر</div>
            <ul>
              <li>عند تغييرك لكلمة السر يُرجى مراعاة ما يلي :
                <ul>
                  {PASSWORD_RULES.map((r) => (
                    <li key={r.id} style={{ color: r.test(nw) ? '#1b7a2e' : undefined }}>{r.text}</li>
                  ))}
                  <li>ألّا تحتوي على أحرف مكررة</li>
                  <li>أن تكون مختلفة عن آخر كلمتي سر</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        <form className="cp-form" onSubmit={submit}>
          <div className="cp-note">« تحتاج لكلمة السر الحالية لتعديلها.<br />« إن كنت نسيتها أو لم تحصل عليها بعد، يُرجى مراجعة شؤون الطلاب.</div>
          <label>كلمة السر الحالية<input type="password" value={cur} onChange={(e) => setCur(e.target.value)} /></label>
          <label>كلمة السر الجديدة<input type="password" value={nw} onChange={(e) => setNw(e.target.value)} /></label>
          <label>تحقق من كلمة السر<input type="password" value={conf} onChange={(e) => setConf(e.target.value)} /></label>
          {err && <div className="svuis-err">{err}</div>}
          <button>عدّل</button>
        </form>
      </div>
    </SvuisShell>
  )
}
