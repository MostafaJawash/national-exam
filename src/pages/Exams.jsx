import { useNavigate } from 'react-router-dom'
import { ExamsShell } from '../components/Common'
import exams from '../data/exams.json'
import { currentUser, fmtDate, fmtTime, getExam, useNow } from '../store'

export default function Exams() {
  const nav = useNavigate()
  const user = currentUser()
  const now = useNow(1000)
  const ex = getExam(user.username)

  return (
    <ExamsShell>
      <div className="info-box">
        <div className="info-bar"><b>Date {fmtDate(now)}</b><b>Time {fmtTime(now)}</b></div>
        <div className="info-grid">
          <div>Student ID: <span className="v">{user.studentId}</span></div>
          <div>Login IP: <span className="v">127.0.0.1</span></div>
          <div>Arabic Name: <span className="v">{user.nameAr}</span></div>
          <div>Login Location: </div>
          <div>English Name: <span className="v">{user.nameEn}</span></div>
          <div>City / Telecenter: <span className="v">{user.city}</span></div>
        </div>
      </div>
      <table className="ex-table">
        <thead>
          <tr><th>#</th><th>alert</th><th className="l">Assessment</th><th>Start Time</th><th>End Time</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {exams.map((e, i) => {
            const status = e.id === 'npe' && ex.submitted ? 'Done' : e.status
            return (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td />
                <td className="l">{e.name}</td>
                <td>{e.start}</td>
                <td>{e.end}</td>
                <td className={'st st-' + status}>{status}</td>
                <td>
                  {status === 'Publishing' && (
                    <button className="act-btn" title="Enter exam" onClick={() => nav('/exams/start/' + e.id)} />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </ExamsShell>
  )
}
