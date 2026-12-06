import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Social, SvuisRegisterMenu, SvuisShell } from '../components/Common'
import { currentUser, fmtDT, login, logout } from '../store'

const TREE = [
  ['Student User Guides', []],
  ['Register Student', ['Registration for old students', 'Registration in Placement Test', "student's payments", 'Student Current Average', 'E-Payment', 'Update Student Registration', 'upload Naqaba File', 'upload Military File', 'Personal Profile', 'Studies Profile']],
  ['Student Area', ['choose Specialization', 'Student Profile', 'Change Password', 'Studies Profile', 'Year Calendar']],
  ['Class & Lectures', ['Lecture&Tutor time', 'Select Classes', 'My Classes', 'Course & Tutors', 'Lecture Time Table', 'Online sessions', 'Download Sessions']],
  ['Exam Area', ['Exam Time Table']],
]

export default function Svuis() {
  const nav = useNavigate()
  const user = currentUser()
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [err, setErr] = useState('')
  const [lastLogin] = useState(() => fmtDT(new Date(Date.now() - 3600e3)))

  if (user?.firstLogin) return <Navigate to="/change-password" replace />

  const submit = (e) => {
    e.preventDefault()
    const found = login(u, p)
    if (!found) return setErr('Login failed: wrong username or password')
    nav(found.firstLogin ? '/change-password' : '/svuis')
  }

  const side = user ? (
    <>
      <div className="svuis-student">
        <div className="avatar" />
        <div className="who"><b>Welcome: {user.nameEn}</b></div>
        <div className="who">User Login: <i>{user.username}</i></div>
        <div className="who">Group: <i>{user.group}</i></div>
        <div className="who">Last Login: <i>{lastLogin}</i></div>
        <div className="who">Login IP: <i>127.0.0.1</i></div>
        <div className="who">Log out <a className="exit" onClick={() => { logout(); nav('/svuis') }}>⎋ exit from svuis</a></div>
      </div>
      <div className="svuis-tree">
        {TREE.map(([t, kids]) => (
          <div key={t}>
            <div className="tr-h">{t}</div>
            {kids.map((k) => <div key={k} className="tr-i">{k}</div>)}
          </div>
        ))}
      </div>
      <Link to="/exams" className="svuis-exams-side">
        <span className="ex-ic">✔</span>
        <span><b>EXams</b><small>EXpert Assessment<br />Management System</small></span>
      </Link>
      <Social />
    </>
  ) : (
    <>
      <SvuisRegisterMenu />
      <form className="svuis-login" onSubmit={submit}>
        <div className="svuis-login-h">👥 Login</div>
        <label>username<input value={u} onChange={(e) => setU(e.target.value)} autoComplete="off" /></label>
        <label>password<input type="password" value={p} onChange={(e) => setP(e.target.value)} /></label>
        <div className="row"><a className="forgot">Forgot Password?</a><button>login</button></div>
        {err && <div className="svuis-err">{err}</div>}
      </form>
      <Social />
    </>
  )

  return (
    <SvuisShell side={side}>
      {!user && <p className="hint">تلميح تدريبي: الحسابات الوهمية موجودة في README.</p>}
    </SvuisShell>
  )
}
