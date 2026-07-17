import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  Books,
  Brain,
  ChartLineUp,
  CheckCircle,
  DownloadSimple,
  FilePdf,
  GlobeHemisphereWest,
  Heart,
  House,
  List,
  ShieldCheck,
  SpeakerHigh,
  SpeakerSlash,
  Sparkle,
  TrendUp,
  UsersThree,
  X,
} from '@phosphor-icons/react'
import { assignments } from './data'
import type { Assignment } from './data'

type Route = 'home' | 'projects' | 'summary' | `assignment-${number}`

const routes = [
  { id: 'home', label: 'Trang chủ', icon: House },
  { id: 'projects', label: 'Bài tập', icon: Books },
  { id: 'summary', label: 'Tổng kết', icon: ChartLineUp },
] as const

function readRoute(): Route {
  const value = window.location.hash.replace('#/', '').replace('#', '')
  if (/^assignment-[1-6]$/.test(value)) return value as Route
  if (value === 'projects' || value === 'summary') return value
  return 'home'
}

function useBass() {
  const [enabled, setEnabled] = useState(false)
  const context = useRef<AudioContext | null>(null)

  const pulse = useCallback((strong = false) => {
    if (!enabled && !strong) return
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    context.current ??= new AudioContextClass()
    const now = context.current.currentTime
    const oscillator = context.current.createOscillator()
    const gain = context.current.createGain()
    const filter = context.current.createBiquadFilter()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(strong ? 92 : 72, now)
    oscillator.frequency.exponentialRampToValueAtTime(44, now + 0.22)
    filter.type = 'lowpass'
    filter.frequency.value = 180
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(strong ? 0.2 : 0.12, now + 0.018)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26)
    oscillator.connect(filter).connect(gain).connect(context.current.destination)
    oscillator.start(now)
    oscillator.stop(now + 0.28)
  }, [enabled])

  const toggle = useCallback(() => {
    setEnabled((value) => {
      if (!value) setTimeout(() => pulse(true), 0)
      return !value
    })
  }, [pulse])

  useEffect(() => () => { void context.current?.close() }, [])
  return { enabled, toggle, pulse }
}

function Header({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  const [open, setOpen] = useState(false)
  const active = route.startsWith('assignment-') ? 'projects' : route
  return (
    <header className="site-header">
      <button className="brand" onClick={() => navigate('home')}>
        <span>MA</span>
        <strong>Phạm Mai Anh</strong>
      </button>
      <nav className={open ? 'is-open' : ''} aria-label="Điều hướng chính">
        {routes.map((item) => {
          const Icon = item.icon
          return (
            <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => { navigate(item.id); setOpen(false) }}>
              <Icon size={18} weight={active === item.id ? 'fill' : 'regular'} />
              {item.label}
            </button>
          )
        })}
      </nav>
      <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Đóng menu' : 'Mở menu'}>
        {open ? <X size={22} /> : <List size={22} />}
      </button>
    </header>
  )
}

function SoundDock({ enabled, toggle }: { enabled: boolean; toggle: () => void }) {
  return (
    <button className={`sound-dock ${enabled ? 'is-on' : ''}`} onClick={toggle} aria-pressed={enabled}>
      <span className="sound-icon">{enabled ? <SpeakerHigh size={19} weight="fill" /> : <SpeakerSlash size={19} />}</span>
      <span className="sound-label">Bass {enabled ? 'on' : 'off'}</span>
      <span className="equalizer" aria-hidden="true">{[1, 2, 3, 4].map((bar) => <i key={bar} />)}</span>
    </button>
  )
}

function HomePage({ navigate }: { navigate: (route: Route) => void }) {
  const reduce = useReducedMotion()
  return (
    <div className="home-page page-wrap">
      <section className="hero-section">
        <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, x: -90 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .72, ease: [.16, 1, .3, 1] }}>
          <span className="eyebrow">Portfolio học phần CNS &amp; AI</span>
          <h1><span>Phạm</span><span>Mai&nbsp;Anh</span></h1>
          <p>Sinh viên Kinh tế quốc tế kết nối tư duy kinh tế, công nghệ số và AI có trách nhiệm.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => navigate('projects')}>Xem 6 bài tập <ArrowRight size={18} weight="bold" /></button>
            <button className="button button-secondary" onClick={() => navigate('summary')}>Đọc tổng kết</button>
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={reduce ? false : { opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .82, delay: .08, ease: [.16, 1, .3, 1] }}>
          <figure className="avatar-frame">
            <img src="./avatar.jpg" alt="Phạm Mai Anh" />

          </figure>
        </motion.div>
      </section>

      <motion.section className="identity-ledger" initial={reduce ? false : { opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }}>
        <div><small>MSSV</small><strong>25051115</strong></div>
        <div><small>Chuyên ngành</small><strong>Kinh tế quốc tế</strong></div>
        <div><small>Trường</small><strong>Đại học Kinh tế - ĐHQGHN</strong></div>
        <div><small>Lớp</small><strong>QH2025 E KTQT 11</strong></div>
      </motion.section>

      <section className="course-statement">
        <motion.div initial={reduce ? false : { opacity: 0, x: -70 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
          <GlobeHemisphereWest size={48} weight="duotone" />
          <h2>Tư duy toàn cầu,<br />năng lực số thực chất.</h2>
        </motion.div>
        <motion.div className="course-note" initial={reduce ? false : { opacity: 0, x: 70 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
          <strong>VNU1001_E252044</strong>
          <p>Học phần Nhập môn Công nghệ số và Ứng dụng trí tuệ nhân tạo giúp mình học cách tổ chức dữ liệu, nghiên cứu, cộng tác và sáng tạo.</p>
          <button className="text-button" onClick={() => navigate('projects')}>Mở hồ sơ bài tập <ArrowRight size={17} /></button>
        </motion.div>
      </section>
    </div>
  )
}

function ProjectStack({ item, index, navigate }: { item: Assignment; index: number; navigate: (route: Route) => void }) {
  const reduce = useReducedMotion()
  const from = index % 2 === 0 ? -100 : 100
  return (
    <motion.article
      className={`project-stack-card project-${item.id}`}
      initial={reduce ? false : { opacity: 0, x: from, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      viewport={{ once: true, amount: .28 }}
      transition={{ duration: .7, ease: [.16, 1, .3, 1] }}
      style={{ '--stack-index': index } as CSSProperties}
    >
      <div className="project-preview">
        <img src={`./report-pages/bai-${item.id}/page-1.png`} alt={`Trang đầu ${item.shortTitle}`} loading={index > 1 ? 'lazy' : 'eager'} />
      </div>
      <div className="project-copy">
        <span className="project-index">Bài {item.id}</span>
        <h2>{item.title}</h2>
        <h3>{item.reportTitle}</h3>
        <button className="button button-dark project-open-button" onClick={() => navigate(`assignment-${item.id}`)}>Mở bài tập <ArrowRight size={18} /></button>
        <p>{item.description}</p>
        <div className="skill-row">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </div>
    </motion.article>
  )
}

function ProjectsPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <div className="projects-page page-wrap">
      <section className="page-heading">
        <span className="eyebrow">Sáu sản phẩm thực hành</span>
        <h1>Một hồ sơ học tập<br />được xếp thành từng lớp.</h1>
        <p>Cuộn qua từng bài, chọn một báo cáo để đọc đầy đủ nội dung và hình ảnh.</p>
      </section>
      <section className="project-stack">
        {assignments.map((item, index) => <ProjectStack key={item.id} item={item} index={index} navigate={navigate} />)}
      </section>
      <div className="projects-end">
        <strong>Sáu bài tập đã hoàn thành.</strong>
        <button className="button button-primary" onClick={() => navigate('summary')}>Xem kỹ năng và tổng kết <ArrowRight size={18} /></button>
      </div>
    </div>
  )
}

function DocumentPage({ src, alt }: { src: string; alt: string }) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  return (
    <figure className={`document-page is-${state}`}>
      {state === 'loading' && <div className="page-skeleton" aria-label="Đang tải trang tài liệu" />}
      {state === 'error' && <div className="page-error"><FilePdf size={28} /><span>Không thể tải trang này.</span></div>}
      <img src={src} alt={alt} loading="lazy" onLoad={() => setState('ready')} onError={() => setState('error')} />
    </figure>
  )
}

function AssignmentPage({ item, navigate }: { item: Assignment; navigate: (route: Route) => void }) {
  const next = assignments.find((assignment) => assignment.id === item.id + 1)
  return (
    <div className="assignment-page page-wrap">
      <button className="back-button" onClick={() => navigate('projects')}><ArrowLeft size={18} /> Danh sách bài tập</button>
      <section className="assignment-heading">
        <div>
          <span className="assignment-label">Bài {item.id} trong 6</span>
          <h1>{item.title}</h1>
          <p>{item.description}</p>
        </div>
        <strong className="assignment-mark">{String(item.id).padStart(2, '0')}</strong>
      </section>

      <section className="assignment-brief">
        <div><TrendUp size={28} weight="duotone" /><span><strong>Mục tiêu thực hành</strong><p>{item.objective}</p></span></div>
        <div><CheckCircle size={28} weight="duotone" /><span><strong>Kết quả lưu trữ</strong><p>{item.pages} trang báo cáo, gồm văn bản, bảng biểu và hình ảnh từ file gốc.</p></span></div>
      </section>

      <section className="document-viewer">
        <header><h2>Nội dung báo cáo</h2><span>{item.pages} trang</span></header>
        <div className="document-pages">
          {Array.from({ length: item.pages }, (_, index) => <DocumentPage key={index + 1} src={`./report-pages/bai-${item.id}/page-${index + 1}.png`} alt={`Bài ${item.id}, trang ${index + 1}`} />)}
        </div>
      </section>

      <section className="lesson-block">
        <Sparkle size={38} weight="duotone" />
        <div><h2>Bài học mình giữ lại</h2><p>{item.lesson}</p></div>
      </section>

      <section className="download-panel">
        <div><FilePdf size={32} /><span><small>Lưu trữ ngoại tuyến</small><strong>Báo cáo bài {item.id}</strong></span></div>
        <div className="download-actions">
          <a className="button button-secondary" href={`./files/bai-${item.id}.pdf`} target="_blank" rel="noreferrer">Mở PDF</a>
          <a className="button button-primary" href={`./files/bai-${item.id}.pdf`} download={`Pham-Mai-Anh-Bai-${item.id}.pdf`}>Tải file <DownloadSimple size={18} weight="bold" /></a>
        </div>
      </section>

      <button className="next-project" onClick={() => navigate(next ? `assignment-${next.id}` : 'summary')}>
        <span><small>{next ? `Bài tiếp theo: ${next.id}` : 'Hoàn thành 6 bài tập'}</small><strong>{next ? next.shortTitle : 'Đi tới tổng kết'}</strong></span>
        <ArrowRight size={26} />
      </button>
    </div>
  )
}

const capabilities = [
  { icon: TrendUp, title: 'Nghiên cứu kinh tế', text: 'Tìm kiếm và đánh giá nguồn về chuyển đổi số, SMEs và thương mại điện tử.', className: 'skill-large' },
  { icon: Brain, title: 'Làm việc với AI', text: 'Viết prompt có cấu trúc và kiểm chứng đầu ra.', className: 'skill-tall' },
  { icon: UsersThree, title: 'Cộng tác số', text: 'Phân công, phối hợp và theo dõi dự án nhóm trực tuyến.', className: 'skill-small' },
  { icon: ShieldCheck, title: 'Trách nhiệm học thuật', text: 'Minh bạch công cụ, bảo vệ dữ liệu và giữ quyền quyết định ở người học.', className: 'skill-wide' },
]

function SummaryPage({ navigate }: { navigate: (route: Route) => void }) {
  const reduce = useReducedMotion()
  return (
    <div className="summary-page page-wrap">
      <section className="summary-hero">
        <motion.div initial={reduce ? false : { opacity: 0, x: -90 }} animate={{ opacity: 1, x: 0 }}>
          <span className="eyebrow">Tổng kết hành trình</span>
          <h1>Kiến thức được ghi lại.<br />Năng lực tiếp tục lớn lên.</h1>
        </motion.div>
        <motion.img src="./avatar.jpg" alt="Phạm Mai Anh" initial={reduce ? false : { opacity: 0, x: 90 }} animate={{ opacity: 1, x: 0 }} />
      </section>

      <section className="capability-grid">
        {capabilities.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.article key={item.title} className={item.className} initial={reduce ? false : { opacity: 0, x: index % 2 ? 80 : -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
              <Icon size={34} weight="duotone" /><h2>{item.title}</h2><p>{item.text}</p>
            </motion.article>
          )
        })}
      </section>

      <section className="reflection-section">
        <motion.div className="reflection-quote" initial={reduce ? false : { opacity: 0, x: -90 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
          <GlobeHemisphereWest size={46} weight="duotone" />
          <h2>Điều mình nhận ra</h2>
          <blockquote>“Công nghệ chỉ tạo ra giá trị khi người học biết đặt câu hỏi, kiểm chứng và chịu trách nhiệm.”</blockquote>
        </motion.div>
        <motion.div className="reflection-copy" initial={reduce ? false : { opacity: 0, x: 90 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
          <p>Trong quá trình thực hiện portfolio, thử thách lớn nhất là chọn lọc lượng thông tin dày, giữ định dạng tài liệu và kết nối nhiều công cụ trong cùng một quy trình.</p>
          <p>Sau sáu bài tập, mình tự tin hơn khi tổ chức dữ liệu, nghiên cứu vấn đề kinh tế, phối hợp nhóm và dùng AI như một trợ lý có kiểm soát.</p>
        </motion.div>
      </section>

      <section className="gratitude-section">
        <motion.div initial={reduce ? false : { opacity: 0, x: -90 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
          <Heart size={42} weight="fill" />
          <h2>Cảm ơn thầy cô<br />đã đồng hành.</h2>
        </motion.div>
        <motion.div initial={reduce ? false : { opacity: 0, x: 90 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}>
          <p>Em xin chân thành cảm ơn thầy cô đã hướng dẫn và tạo cơ hội để chúng em thực hành những năng lực số thiết thực.</p>
          <p>Những kiến thức từ học phần sẽ là nền tảng để em tiếp tục học tập, nghiên cứu và làm việc có trách nhiệm trong môi trường kinh tế toàn cầu.</p>
          <button className="button button-light" onClick={() => navigate('home')}>Trở về trang chủ <ArrowRight size={18} /></button>
        </motion.div>
      </section>
    </div>
  )
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const reduce = useReducedMotion()
  const bass = useBass()

  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHash)
    if (!window.location.hash) window.location.hash = '/home'
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = useCallback((next: Route) => {
    bass.pulse()
    window.location.hash = `/${next}`
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }, [bass, reduce])

  const assignment = useMemo(() => route.startsWith('assignment-') ? assignments.find((item) => item.id === Number(route.split('-')[1])) : undefined, [route])
  const side = route === 'home' || route === 'summary' ? -1 : 1

  return (
    <div className="app-shell">
      <Header route={route} navigate={navigate} />
      <AnimatePresence mode="wait">
        <motion.main key={route} initial={reduce ? false : { opacity: 0, x: side * 70 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: side * -70 }} transition={{ duration: .44, ease: [.16, 1, .3, 1] }}>
          {route === 'home' && <HomePage navigate={navigate} />}
          {route === 'projects' && <ProjectsPage navigate={navigate} />}
          {route === 'summary' && <SummaryPage navigate={navigate} />}
          {assignment && <AssignmentPage item={assignment} navigate={navigate} />}
        </motion.main>
      </AnimatePresence>
      <SoundDock enabled={bass.enabled} toggle={bass.toggle} />
    </div>
  )
}

export default App
