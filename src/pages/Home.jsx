import { Link } from 'react-router-dom'
import { SvuLogo, TrainingBar } from '../components/Common'

const NAV = ['الصفحة الرئيسية', 'جول الجامعة', 'الدراسة في الجامعة', 'مراكز النفاذ', 'ضمان الجودة', 'الخريجون', 'مبادرة التزام', 'دراسات وأبحاث', 'أنشطة الجامعة']
const NEWS = ['مفاضلة خريف 2026', 'أخبار الجامعة', 'أخبار الامتحانات', 'أخبار شؤون الطلاب', 'مناقشة رسائل الماجستير والدكتوراه']
const SERVICES = [
  { t: 'SVUIS', d: 'نظام معلومات وامتحانات الجامعة', c: '#b8a35a', to: '/svuis' },
  { t: 'LMS', d: 'نظام إدارة التعلم', c: '#f5902a' },
  { t: 'Requests System', d: 'نظام الطلبات الالكتروني', c: '#8fbbe3' },
  { t: 'SVUPedia', d: 'موسوعة الجامعة', c: '#3cb44b' },
  { t: 'SVU Email', d: 'نظام البريد الالكتروني', c: '#b5b5b5' },
]

export default function Home() {
  return (
    <div className="home" dir="rtl">
      <div className="home-social">
        {['#3b5998', '#c13584', '#e00', '#0a66c2', '#000', '#2ca5e0', '#00587f'].map((c, i) => (
          <span key={i} style={{ background: c }}>{['f', 'ig', '▶', 'in', 'X', '➤', '☎'][i]}</span>
        ))}
      </div>
      <div className="home-page">
        <header className="home-head">
          <div className="home-logo">
            <SvuLogo size={78} />
            <div>
              <b>الجامعة الافتراضية السورية</b>
              <small dir="ltr">SYRIAN VIRTUAL UNIVERSITY</small>
            </div>
          </div>
          <div className="home-tag">
            <h2>اعبر حدود الزمان والمكان</h2>
            <div className="tag-en" dir="ltr">Beyond The Boundaries Of Time &amp; Place</div>
            <div className="home-tools">
              <span className="flags">🇬🇧 🇸🇾</span>
              <input placeholder="بحث" />
            </div>
          </div>
        </header>
        <div className="home-llc">الموقع الالكتروني لمركز التعلم مدى الحياة <small dir="ltr">LLC Lifelong Learning Center</small></div>
        <nav className="home-nav">
          {NAV.map((n, i) => <a key={n} className={i === 0 ? 'on' : ''}>{n}</a>)}
        </nav>
        <div className="home-cols">
          <section className="home-slider">
            <div className="sl-top"><span>الذكرى الثانية</span><b>اليوم الوطني السوري – عيد التحرير</b><span>01 / 04</span></div>
            <div className="sl-body">
              <div className="sl-img" />
              <div className="sl-txt"><h2>يوم الوفاء</h2><span className="sl-date">5 كانون الأول 2026</span></div>
            </div>
          </section>
          <aside className="home-news">
            <div className="nw-h">آخر الأخبار</div>
            {NEWS.map((n, i) => <a key={n} className={i === 0 ? 'gold' : ''}>{n}</a>)}
          </aside>
        </div>
        <h2 className="home-sec">أنظمة وخدمات الجامعة</h2>
        <div className="svc-grid">
          {SERVICES.map((s) => {
            const body = (
              <>
                <b dir="ltr">{s.t}</b>
                <span>{s.d}</span>
              </>
            )
            return s.to ? (
              <Link key={s.t} to={s.to} className="svc" style={{ borderTopColor: s.c }}>{body}</Link>
            ) : (
              <a key={s.t} className="svc" style={{ borderTopColor: s.c }}>{body}</a>
            )
          })}
        </div>
        <div className="home-cards">
          <div className="hc"><div className="hc-ic">＋👤</div><h3>خاص بالطلاب الجدد</h3><hr /><p>دليل القبول الجامعي</p><p>تسجيل الطلاب الجدد</p></div>
          <div className="hc"><div className="hc-ic llc"><SvuLogo size={90} /></div><h3>الدورات التدريبية</h3><hr /><p>التحليل الإحصائي باستخدام برنامج SPSS</p></div>
        </div>
        <p className="home-note"><Link to="/notes">ملاحظات هامة للامتحان الوطني ←</Link></p>
      </div>
      <TrainingBar />
    </div>
  )
}
