import { Link } from 'react-router-dom'
import { ExamsShell } from '../components/Common'
import { PDF_FILE, XLSX_FILE } from '../data/config'

const FILES = [
  { name: XLSX_FILE, size: 21395, desc: 'ملف الإجابة' },
  { name: PDF_FILE, size: 441755, desc: 'دفتر الأسئلة' },
]

const TYPES = {
  xlsx: { description: 'Excel Workbook', accept: { 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] } },
  pdf: { description: 'PDF Document', accept: { 'application/pdf': ['.pdf'] } },
}

function plainDownload(name) {
  const a = document.createElement('a')
  a.href = '/' + name
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
}

// يفتح نافذة Save As حقيقية؛ يرجع للتنزيل العادي إن لم تُدعم، ويتجاهل الإلغاء بصمت
async function saveAs(e, name) {
  e.preventDefault()
  if (typeof window.showSaveFilePicker !== 'function') return plainDownload(name)
  const ext = name.split('.').pop().toLowerCase()
  let handle
  try {
    handle = await window.showSaveFilePicker({ suggestedName: name, types: [TYPES[ext]] })
  } catch (err) {
    if (err?.name === 'AbortError') return // ألغى المستخدم النافذة
    return plainDownload(name)
  }
  try {
    const res = await fetch('/' + name)
    if (!res.ok) throw new Error('fetch failed')
    const w = await handle.createWritable()
    await w.write(await res.blob())
    await w.close()
  } catch {
    plainDownload(name)
  }
}

export default function ExamFiles() {
  return (
    <ExamsShell>
      <table className="files-table">
        <thead>
          <tr><th>#</th><th>File Name</th><th>Size</th><th>Description</th><th>User</th></tr>
        </thead>
        <tbody>
          {FILES.map((f, i) => (
            <tr key={f.name}>
              <td>{i + 1}</td>
              <td><a href={'/' + f.name} onClick={(e) => saveAs(e, f.name)}>{f.name}</a></td>
              <td>{f.size}</td>
              <td dir="rtl">{f.desc}</td>
              <td />
            </tr>
          ))}
        </tbody>
      </table>
      <p className="files-go">
        <Link to="/exams/room" className="btn-grey">Go to Question 1 (upload answer file) ›</Link>
      </p>
    </ExamsShell>
  )
}
