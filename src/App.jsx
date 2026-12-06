import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { currentUser, getExam } from './store'
import Home from './pages/Home'
import Svuis from './pages/Svuis'
import ChangePassword from './pages/ChangePassword'
import Exams from './pages/Exams'
import StartExam from './pages/StartExam'
import ExamFiles from './pages/ExamFiles'
import ExamRoom from './pages/ExamRoom'
import Submit from './pages/Submit'
import Notes from './pages/Notes'

function RequireAuth({ children, needPasscode }) {
  const loc = useLocation()
  const u = currentUser()
  if (!u) return <Navigate to="/svuis" replace state={{ from: loc.pathname }} />
  if (u.firstLogin) return <Navigate to="/change-password" replace />
  if (needPasscode && !getExam(u.username).passcodeOk) return <Navigate to="/exams" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/svuis" element={<Svuis />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route path="/notes" element={<Notes />} />
      <Route path="/exams" element={<RequireAuth><Exams /></RequireAuth>} />
      <Route path="/exams/start/:id" element={<RequireAuth><StartExam /></RequireAuth>} />
      <Route path="/exams/files" element={<RequireAuth needPasscode><ExamFiles /></RequireAuth>} />
      <Route path="/exams/room" element={<RequireAuth needPasscode><ExamRoom /></RequireAuth>} />
      <Route path="/exams/submit" element={<RequireAuth needPasscode><Submit /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
