import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { currentUser, fmtDT, logout, useNow } from '../store'

export function SvuLogo({ size = 70, light = false }) {
  const gold = '#b8a35a'
  const blue = light ? '#fff' : '#00587f'
  return (
    <svg width={size} height={size * 0.95} viewBox="0 0 100 95" aria-label="SVU">
      <path d="M18 52 C18 22 34 6 50 6 C66 6 82 22 82 52 Z" fill="none" stroke={gold} strokeWidth="3" />
      <path d="M28 52 C28 30 38 16 50 16 C62 16 72 30 72 52 Z" fill={blue} opacity=".85" />
      <ellipse cx="50" cy="38" rx="17" ry="7" fill="none" stroke={gold} strokeWidth="2.5" transform="rotate(-25 50 38)" />
      <text x="50" y="82" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold" fontSize="38" fill={gold}>SVU</text>
      <rect x="14" y="88" width="72" height="3" fill={blue} />
    </svg>
  )
}

export function TrainingBar() {
  return <div className="training-bar">نسخة تدريبية – بيانات وهمية، غير متصلة بخوادم الجامعة ولا تمثل الموقع الرسمي</div>
}

/* ===== غلاف SVUIS (LTR) ===== */
export function SvuisShell({ side, children }) {
  const now = useNow(1000)
  const [t] = useState(() => (Math.random() * 0.01).toString())
  return (
    <div className="svuis" dir="ltr">
      <div className="svuis-page">
        <div className="svuis-banner">
          <SvuLogo size={90} />
          <div className="svuis-title">
            <b className="svuis-b1">SVU<span>IS</span></b>
            <span>Syrian Virtual University</span>
          </div>
          <div className="svuis-grads" aria-hidden>🎓🎓🎓</div>
        </div>
        <nav className="svuis-nav">
          <Link to="/svuis">Home</Link>
          <Link to="/">SVU Portal</Link>
          <a href="#e">E-mail</a>
          <a href="#l">LMS</a>
          <a href="#r">Request system</a>
          <a href="#c">English Courses</a>
        </nav>
        <div className="svuis-body">
          <aside className="svuis-side">{side}</aside>
          <main className="svuis-main">
            <h2><i />Syrian Virtual University Information System <em>(SVUIS)</em></h2>
            <div className="svuis-date">{fmtDT(now)}</div>
            {children}
          </main>
        </div>
        <div className="svuis-foot">Copyright © 2011-2012, SVU All rights reserved.</div>
      </div>
      <div className="svuis-perf">page in {t} seconds</div>
      <TrainingBar />
    </div>
  )
}

export function SvuisRegisterMenu() {
  return (
    <div className="svuis-menu">
      <div className="svuis-menu-h">▬ Register Student</div>
      <a className="lk">Registration of the New student</a>
      <a className="lk">Student Registration Guide</a>
      <a className="lk">SVU Calendar</a>
      <div className="svuis-menu-h info"><span>i</span> Training Center</div>
    </div>
  )
}

export function Social() {
  return (
    <div className="svuis-social">
      <div className="soc yt"><b>You<br />Tube</b><span>Find us on you tube</span></div>
      <div className="soc fb"><b>f</b><span>Find us on facebook</span></div>
    </div>
  )
}

/* ===== غلاف EXAMS (LTR) ===== */
export function ExamsLogo() {
  return (
    <span className="exams-logo">
      E<span style={{ color: '#e53935' }}>X</span><span style={{ color: '#fbc02d' }}>A</span>
      <span style={{ color: '#43a047' }}>M</span><span style={{ color: '#d81b60' }}>S</span>
    </span>
  )
}

export function ExamsShell({ children, wide }) {
  const user = currentUser()
  const nav = useNavigate()
  const now = useNow(1000)
  const exit = () => {
    logout()
    nav('/svuis')
  }
  return (
    <div className="exams" dir="ltr">
      <div className="exams-page">
        <div className="exams-top">
          <SvuLogo size={46} light />
          <div className="exams-top-t">
            <span>Syrian Virtual University Information System</span>
          </div>
          <div className="exams-top-b">
            <ExamsLogo />
          </div>
        </div>
        <nav className="exams-nav">
          <Link to="/svuis">Home</Link>
          <a>University Profile</a>
          <a>University Structure</a>
          <a>Boards &amp; Councils</a>
          <a>Academic Programs</a>
          <Link to="/notes">Notes</Link>
        </nav>
        <div className="exams-body">
          <aside className="exams-side">
            <div className="avatar" />
            <div className="who"><b>Welcome: {user?.nameEn}</b></div>
            <div className="who">User Login: <i>{user?.username}</i></div>
            <div className="who">Group: <i>{user?.group}</i></div>
            <div className="who">Last Login: <i>{fmtDT(new Date(now.getTime() - 3600e3))}</i></div>
            <div className="who">Login IP: <i>127.0.0.1</i></div>
            <div className="who"><a onClick={exit} className="exit">Log out ⎋ exit from svuis</a></div>
          </aside>
          <main className={'exams-main' + (wide ? ' wide' : '')}>
            <h3 className="exams-h">EXpert Assessment Management System: <ExamsLogo /></h3>
            {children}
          </main>
        </div>
        <div className="exams-foot">Copyright © 2011-2012, SVU All rights reserved.</div>
      </div>
      <TrainingBar />
    </div>
  )
}
