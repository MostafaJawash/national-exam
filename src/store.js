import { useEffect, useState } from 'react'
import users from './data/users.json'

const LS = window.localStorage
const read = (k, d) => {
  try {
    const v = LS.getItem(k)
    return v ? JSON.parse(v) : d
  } catch {
    return d
  }
}
const write = (k, v) => LS.setItem(k, JSON.stringify(v))

// ---- المستخدمون ----
const overrides = () => read('svu_user_overrides', {})
export function getUser(username) {
  const base = users.find((u) => u.username === username)
  if (!base) return null
  return { ...base, ...(overrides()[username] || {}) }
}
// تصفير كامل لحساب: كلمة السر ترجع للابتدائية + حالة الامتحان تُمسح
export function resetAccount(username) {
  const o = overrides()
  delete o[username]
  write('svu_user_overrides', o)
  LS.removeItem('svu_exam_' + username)
  LS.removeItem('svu_last_login_' + username)
}
export function login(username, password) {
  const name = username.trim()
  // إذا أنهى هذا الحساب امتحانه سابقاً، نبدأ من الصفر بكلمة السر الابتدائية
  if (getExam(name).submitted) resetAccount(name)
  const u = getUser(name)
  if (!u || u.password !== password) return null
  write('svu_session', {
    username: u.username,
    lastLogin: read('svu_last_login_' + u.username, new Date().toISOString().replace('T', ' ').slice(0, 19)),
  })
  write('svu_last_login_' + u.username, new Date().toISOString().replace('T', ' ').slice(0, 19))
  return u
}
export const currentSession = () => read('svu_session', null)
export const currentUser = () => {
  const s = currentSession()
  return s ? getUser(s.username) : null
}
export function logout() {
  const s = currentSession()
  if (s && getExam(s.username).submitted) resetAccount(s.username)
  LS.removeItem('svu_session')
}

export const PASSWORD_RULES = [
  { id: 'len', text: 'أن تحتوي على 8 محارف على الأقل', test: (p) => p.length >= 8 },
  { id: 'upper', text: 'أن تحتوي على حرف لاتيني كبير', test: (p) => /[A-Z]/.test(p) },
  { id: 'lower', text: 'أن تحتوي على حرف لاتيني صغير', test: (p) => /[a-z]/.test(p) },
]
export function changePassword(username, current, next, confirm) {
  const u = getUser(username)
  if (!u || u.password !== current) return 'كلمة السر الحالية غير صحيحة'
  if (next !== confirm) return 'كلمة السر الجديدة وحقل التحقق غير متطابقين'
  if (next === current) return 'يجب أن تختلف كلمة السر الجديدة عن الحالية'
  const failed = PASSWORD_RULES.filter((r) => !r.test(next))
  if (failed.length) return 'كلمة السر لا تحقق الشروط: ' + failed.map((r) => r.text).join('، ')
  const o = overrides()
  o[username] = { ...(o[username] || {}), password: next, firstLogin: false }
  write('svu_user_overrides', o)
  return null
}

// ---- حالة الامتحان لكل مستخدم ----
const key = (u) => 'svu_exam_' + u
export const getExam = (u) => read(key(u), { passcodeOk: false, startedAt: null, file: null, answers: null, validated: false, submitted: false, submittedAt: null })
export const setExam = (u, patch) => {
  const v = { ...getExam(u), ...patch }
  write(key(u), v)
  return v
}
export const resetExam = (u) => resetAccount(u)

export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms)
    return () => clearInterval(t)
  }, [ms])
  return now
}
export const pad = (n) => String(n).padStart(2, '0')
export const fmtDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const fmtTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
export const fmtDT = (d) => `${fmtDate(d)} ${fmtTime(d)}`
