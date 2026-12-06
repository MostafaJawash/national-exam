import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { parseAnswerSheet } from '../parseAnswerSheet'
import { ExamsShell } from '../components/Common'
import { EXAM_DURATION_MIN } from '../data/config'
import { currentUser, fmtDT, getExam, pad, setExam, useNow } from '../store'

export default function ExamRoom() {
  const nav = useNavigate()
  const user = currentUser()
  const now = useNow(500)
  const [ex, setEx] = useState(() => getExam(user.username))
  const [picked, setPicked] = useState(null)
  const [msgs, setMsgs] = useState([])
  const [errs, setErrs] = useState([])
  const [comment, setComment] = useState('')
  const [confirm, setConfirm] = useState(false)
  const fileRef = useRef(null)

  const left = Math.max(0, ex.startedAt + EXAM_DURATION_MIN * 60000 - now.getTime())
  const mm = Math.floor(left / 60000), ss = Math.floor((left % 60000) / 1000)

  useEffect(() => {
    if (ex.submitted) return nav('/exams/submit', { replace: true })
    if (left <= 0) {
      setExam(user.username, { submitted: true, submittedAt: Date.now(), auto: true })
      nav('/exams/submit', { replace: true })
    }
  }, [left, ex.submitted, nav, user.username])

  const onChoose = (e) => {
    setPicked(e.target.files[0] || null)
    setMsgs([]); setErrs([])
  }

  const validate = async () => {
    setMsgs([]); setErrs([])
    if (!picked) return setErrs(['Please choose a file first'])
    if (!/\.xlsx$/i.test(picked.name)) return setErrs(['الملف يجب أن يكون بصيغة .xlsx (ملف Excel)'])
    try {
      const { info, answers, errors } = parseAnswerSheet(await picked.arrayBuffer())
      if (errors.length) return setErrs(errors)
      const file = { name: picked.name, size: picked.size, time: fmtDT(new Date()), comment }
      setEx(setExam(user.username, { file, answers, info, validated: true }))
      setMsgs([`File [${picked.name}] is valid, and was successfully uploaded`, 'Your Answer Updated Successfully!'])
    } catch {
      setErrs(['تعذّرت قراءة الملف: ليس ملف Excel صالحاً'])
    }
  }

  return (
    <ExamsShell wide>
      <div className="room">
        <div className="room-top">
          <div className="timer">{pad(mm)}:{pad(ss)}</div>
          <button className="power" title="Finish exam" onClick={() => setConfirm(true)}>⏻</button>
        </div>
        <div className="room-grid">
          <aside className="room-menu">
            <div className="qm-h">📁 Questions</div>
            <label className="qm-i">
              <span className={'qm-box ' + (ex.validated ? 'blue' : 'red')}>{ex.validated ? '✔' : ''}</span>
              Question 1
            </label>
          </aside>
          <section className="room-q">
            <div className="started">Exam Started on: <b>{fmtDT(new Date(ex.startedAt))}</b><br /><small>Please Start Answering by Clicking any question in the Left Menu</small></div>
            <div className="q-head"><b>Question 1</b><b className="mk">100.00/100 Marks</b></div>
            <div className="q-text">test</div>
            <div className="ans-h">Answers <span>*</span></div>
            <table className="ans-table">
              <thead><tr><th>#</th><th>File Name</th><th>Size</th><th>Date/Time</th><th>Description</th></tr></thead>
              <tbody>
                {ex.file && (
                  <tr><td>1</td><td>{ex.file.name}</td><td>{ex.file.size}</td><td>{ex.file.time}</td><td>{ex.file.comment}</td></tr>
                )}
              </tbody>
            </table>
            <div className="up-note">* To Upload a new File, Please Browse for a file, then Click on Validate Answer.</div>
            <div className="cm-lbl"><b>Comments:</b> optional field to describe the new uploaded file.</div>
            <textarea className="cm" value={comment} onChange={(e) => setComment(e.target.value)} />
            <div className="choose">
              <input ref={fileRef} type="file" accept=".xlsx" hidden onChange={onChoose} />
              <button type="button" className="btn-choose" onClick={() => fileRef.current.click()}>Choose File</button>
              <span>{picked ? picked.name : 'No file chosen'}</span>
            </div>
            <div className="center"><button className="btn-validate" onClick={validate}>Validate Answer</button></div>
            {msgs.length > 0 && <div className="ok-bar">{msgs.map((m) => <div key={m}>› {m}</div>)}</div>}
            {errs.length > 0 && <div className="err-bar">{errs.map((m) => <div key={m}>› {m}</div>)}</div>}
          </section>
        </div>
      </div>
      {confirm && (
        <div className="modal-bg">
          <div className="modal" dir="rtl">
            <p>هل تريد إنهاء الامتحان</p>
            <button className="m-no" onClick={() => setConfirm(false)}>لا</button>
            <button className="m-yes" onClick={() => nav('/exams/submit')}>حسناً</button>
          </div>
        </div>
      )}
    </ExamsShell>
  )
}
