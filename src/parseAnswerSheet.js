import * as XLSX from 'xlsx'
import { QUESTION_COUNT } from './data/config'

const LETTERS = ['A', 'B', 'C', 'D', 'E']
const norm = (v) => String(v ?? '').trim()

// يقرأ ملف الإجابة ويعيد { info, answers, errors }
export function parseAnswerSheet(buf) {
  const wb = XLSX.read(buf, { type: 'array' })
  const ws = wb.Sheets[wb.SheetNames[0]]
  if (!ws) throw new Error('empty')
  const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' })
  const info = {}
  const labels = { id: 'الرقم الامتحاني', name: 'الاسم', uni: 'الجامعة' }
  let qCol = -1, aCol = -1, hRow = -1
  aoa.forEach((row, r) => {
    row.forEach((cell, c) => {
      const t = norm(cell)
      for (const [k, lab] of Object.entries(labels)) if (t === lab && !(k in info)) info[k] = norm(aoa[r]?.[c + 1])
      if (t === 'رقم السؤال') { qCol = c; hRow = r }
      if (t === 'الإجابة') aCol = c
    })
  })
  const answers = {}
  if (hRow >= 0 && aCol >= 0) {
    for (let r = hRow + 1; r < aoa.length; r++) {
      const n = Number(aoa[r][qCol])
      const a = norm(aoa[r][aCol]).toUpperCase()
      if (Number.isInteger(n) && n >= 1 && n <= QUESTION_COUNT && a) answers[n] = a
    }
  }
  const errors = []
  if (hRow < 0 || aCol < 0) errors.push('ملف الإجابة غير صالح: لم يتم العثور على جدول (رقم السؤال / الإجابة). استخدم الملف الذي حمّلته من الامتحان.')
  if (!info.id) errors.push('الرقم الامتحاني غير مُدخل')
  if (!info.name) errors.push('الاسم غير مُدخل')
  if (!info.uni) errors.push('اسم الجامعة غير مُدخل')
  const missing = [], bad = []
  for (let n = 1; n <= QUESTION_COUNT; n++) {
    if (!answers[n]) missing.push(n)
    else if (!LETTERS.includes(answers[n])) bad.push(n)
  }
  if (hRow >= 0) {
    if (missing.length) errors.push(`إجابات ناقصة (${QUESTION_COUNT - missing.length}/${QUESTION_COUNT}): الأسئلة ${missing.join('، ')}`)
    if (bad.length) errors.push(`إجابات غير صحيحة الصيغة (يجب A–E) للأسئلة: ${bad.join('، ')}`)
  }
  return { info, answers, errors }
}

