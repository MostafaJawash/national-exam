import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ExamsShell } from '../components/Common'
import answerKey from '../data/answerKey.json'
import { QUESTION_COUNT } from '../data/config'
import { currentUser, getExam, logout, resetExam, setExam } from '../store'

export default function Submit() {
  const nav = useNavigate()
  const user = currentUser()
  const [ex, setEx] = useState(() => getExam(user.username))
  const [showResult, setShowResult] = useState(false)

  const submit = () => setEx(setExam(user.username, { submitted: true, submittedAt: Date.now() }))
  const again = () => {
    // تصفير كامل ثم العودة لصفحة الدخول بكلمة السر الابتدائية
    logout()
    resetExam(user.username)
    nav('/svuis')
  }

  if (!ex.submitted) {
    return (
      <ExamsShell>
        <div className="submit-box">
          <h4>Submit Exam</h4>
          <p>Are you sure to submit your exam Now!</p>
          {!ex.validated && <p className="err-red">Warning: no answer file has been validated yet.</p>}
          <button className="btn-submit" onClick={submit}>Submit</button>{' '}
          <Link to="/exams/room" className="btn-grey">Back</Link>
        </div>
      </ExamsShell>
    )
  }

  const wrong = []
  let score = 0
  for (let n = 1; n <= QUESTION_COUNT; n++) {
    const a = ex.answers?.[n]
    if (a === answerKey[n]) score++
    else wrong.push({ n, a: a || '—', c: answerKey[n] })
  }

  return (
    <ExamsShell>
      <div className="submit-box">
        <div className="ok-bar">
          <div>› Your exam has been submitted successfully{ex.auto ? ' (time is over – auto submitted)' : ''}.</div>
          <div>› {ex.file ? `File [${ex.file.name}] was uploaded and answers delivered.` : 'No answer file was uploaded.'}</div>
        </div>
        <p>This exam is now locked – you cannot upload again.</p>
        <p className="err-red" style={{ fontWeight: 400 }}>عند تسجيل الخروج يُصفَّر الحساب تلقائياً: ترجع كلمة السر الابتدائية ويبدأ التدريب من جديد.</p>
        <button className="btn-grey" onClick={() => setShowResult((v) => !v)}>عرض النتيجة التدريبية</button>{' '}
        <button className="btn-grey" onClick={again}>إعادة التدريب من الصفر</button>{' '}
        <Link to="/exams" className="btn-grey">Back to exams</Link>
        {showResult && (
          <div className="result" dir="rtl">
            <h4>النتيجة التدريبية: {score} / {QUESTION_COUNT}</h4>
            {wrong.length === 0 ? <p>ممتاز! كل الإجابات صحيحة.</p> : (
              <table className="files-table">
                <thead><tr><th>السؤال</th><th>إجابتك</th><th>الصحيحة</th></tr></thead>
                <tbody>{wrong.map((w) => <tr key={w.n}><td>{w.n}</td><td>{w.a}</td><td>{w.c}</td></tr>)}</tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </ExamsShell>
  )
}
