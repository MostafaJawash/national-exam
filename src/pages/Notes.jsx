import { Link } from 'react-router-dom'
import { SvuLogo, TrainingBar } from '../components/Common'

export default function Notes() {
  return (
    <div className="notes" dir="rtl">
      <SvuLogo size={70} />
      <h2>ملاحظات هامة</h2>
      <p>لتقديم الامتحان الوطني عبر نظام الجامعة الافتراضية السورية يجب على الطالب:</p>
      <ul>
        <li>استخدام الحاسب بشكل جيد</li>
        <li>استخدام برنامج (EXCEL) والعمل عليه بشكل جيد</li>
        <li>إحضار اسم المستخدم وكلمة المرور والرقم الخاص بمركز القياس والتقويم إلى الامتحان</li>
      </ul>
      <Link to="/">← العودة</Link>
      <TrainingBar />
    </div>
  )
}
