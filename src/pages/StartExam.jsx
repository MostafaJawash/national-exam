import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ExamsShell } from '../components/Common'
import { ACTIVE_EXAM_ID, EXAM_PASSCODE } from '../data/config'
import { currentUser, getExam, setExam } from '../store'

export default function StartExam() {
  const { id } = useParams()
  const nav = useNavigate()
  const user = currentUser()
  const [code, setCode] = useState('')
  const [err, setErr] = useState('')
  if (id !== ACTIVE_EXAM_ID) return <Navigate to="/exams" replace />

  const start = () => {
    if (code !== EXAM_PASSCODE) return setErr('Wrong passcode')
    const cur = getExam(user.username)
    setExam(user.username, { passcodeOk: true, startedAt: cur.startedAt || Date.now() })
    nav(cur.submitted ? '/exams/submit' : '/exams/files')
  }

  return (
    <ExamsShell>
      <div className="start-exam">
        <h4>Start Exam</h4>
        <p>To Start your Exam, Please Enter Exam Passcode, then Click Start</p>
        <input type="password" value={code} onChange={(e) => { setCode(e.target.value); setErr('') }} onKeyDown={(e) => e.key === 'Enter' && start()} autoFocus />
        <br />
        <button className="btn-start" onClick={start}>Start</button>
        {err && <div className="err-red">{err}</div>}
      </div>
    </ExamsShell>
  )
}
