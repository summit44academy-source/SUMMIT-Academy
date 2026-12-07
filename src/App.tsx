import { useState, useRef, ReactNode, useEffect } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from './router'
import { D, P, W, H, F } from './data'
import { useL, useT, Form, Field } from './lib'
import { Icon } from './icons'
import { Loader, Particles, Cursor } from './fx'
import { Brand } from './Brand'

const Sec = ({ alt, children }: { alt?: boolean; children: ReactNode }) => <section className={alt ? 'alt' : ''}><div className="w">{children}</div></section>
const Head = ({ k }: { k: string }) => { const t = useT(); return <div className="w ph"><h1>{t(k)}</h1></div> }

function Nav() {
  const { i, set } = useL(); const t = useT(); const [open, setOpen] = useState(false)
  const loc = useLocation(); useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  const links: [string, string][] = [['/', 'Home|الرئيسية'], ['/departments', 'n_dep'], ['/programs', 'n_prog'], ['/about', 'n_about'], ['/instructor', 'n_inst'], ['/contact', 'n_contact']]
  return (<nav><div className="w">
    <Brand />
    <div className={'links' + (open ? ' open' : '')}>
      {links.map(([p, k]) => <NavLink key={p} to={p} end={p === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{k.includes('|') ? k.split('|')[i] : t(k)}</NavLink>)}
      <div className="lang">{(['en', 'ar'] as const).map(l => <button key={l} className={(i === 0) === (l === 'en') ? 'on' : ''} onClick={() => set(l)}>{l.toUpperCase()}</button>)}</div>
      <Link className="btn" to="/register">{t('join')}</Link>
    </div>
    <button id="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
  </div></nav>)
}

const TILES: [string, string, string][] = [['#5b3fe0', '#fff', 'π'], ['#120f3c', '#fff', 'Aع'], ['#22d3ee', '#07061a', '</>'], ['#d6287a', '#fff', '✦'], ['#ffb020', '#07061a', '123'], ['#241a78', '#fff', 'A+']]
const Depts = () => { const { i } = useL(); const t = useT(); return <section><div className="w">
  <div className="dh"><h2>{t('dep_t')}</h2><p className="sub">{t('dep_s')}</p></div>
  <div className="bento">{D.map((d, n) => <Link to="/register" key={d[2]} className="tile" style={{ background: TILES[n][0], color: TILES[n][1] }}>
    <span className="wm" aria-hidden="true">{TILES[n][2]}</span><span className="tn">0{n + 1}</span><span className="tic"><Icon n={d[0]} /></span>
    <h3>{d[2 + i]}</h3><p>{d[4 + i]}</p><span className="go">{t('more')} <Icon n="arrow" cls="arr" /></span></Link>)}</div></div></section> }
const Progs = () => { const { i } = useL(); const t = useT(); return <Sec alt><h2>{t('prog_t')}</h2><p className="sub">{t('prog_s')}</p>
  <div className="tbl">{P.map(p => <Link to="/register" className="cell" key={p[1]}><Icon n={p[0]} /><h3>{p[1 + i]}</h3><p>{p[3 + i]}</p><span className="lm">{t('more')}</span></Link>)}</div></Sec> }
const How = () => { const { i } = useL(); const t = useT(); return <section className="dark"><div className="w"><h2>{t('how_t')}</h2><ol className="tl">{H.map((h, n) => <li key={n}><span>{n + 1}</span><h3>{h[i]}</h3></li>)}</ol></div></section> }
const Why = () => { const { i } = useL(); const t = useT(); return <section><div className="w split"><div className="stick"><h2>{t('why_t')}</h2><p className="sub">{t('about_p')}</p></div>
  <ul className="why">{W.map(w => <li key={w[1]}><Icon n={w[0]} /><h3>{w[1 + i]}</h3></li>)}</ul></div></section> }
const CTAs = () => { const t = useT(); return <section><div className="w two">
  <div className="big" style={{ background: 'var(--p)' }}><h3>{t('stu_t')}</h3><p>{t('stu_p')}</p><Link className="btn" to="/register">{t('stu_b')}</Link></div>
  <div className="big" style={{ background: 'var(--n)' }}><h3>{t('ins_t')}</h3><p>{t('ins_p')}</p><Link className="btn" to="/instructor">{t('ins_b')}</Link></div></div></section> }
const Faq = () => { const { i } = useL(); const t = useT(); return <section><div className="w" style={{ maxWidth: 780 }}><h2>{t('faq_t')}</h2>{F.map(f => <details key={f[0]}><summary>{f[i]}</summary><p>{f[2 + i]}</p></details>)}</div></section> }
const Final = () => { const t = useT(); return <section className="final"><div className="w"><h2>{t('fin_t')}</h2><Link className="btn" to="/register">{t('join')}</Link></div></section> }

function Count({ to }: { to: number }) {
  const r = useRef<HTMLSpanElement>(null); const [v, setV] = useState(0)
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now()
    const f = (t: number) => { const p = Math.min((t - t0) / 1400, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) })
    io.observe(r.current!); return () => io.disconnect() }, [to])
  return <span ref={r}>{v}</span>
}
function useFx() {
  const { pathname } = useLocation(); const { i } = useL()
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; el.classList.add('in'); io.unobserve(el); setTimeout(() => el.classList.add('done'), 1500) } }), { threshold: 0.12 })
    document.querySelectorAll('section h2,.sub,.drow,.tile,.cell,.tl li,.why li,.big,.card,details,form,.stats>div').forEach(el => {
      el.classList.add('rv'); (el as HTMLElement).style.setProperty('--d', (Array.from(el.parentElement!.children).indexOf(el) % 6) * 80 + 'ms'); io.observe(el) })
    return () => io.disconnect()
  }, [pathname, i])
  useEffect(() => { const f = () => document.body.classList.toggle('sc', window.scrollY > 24); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
}
const Marq = () => { const { i } = useL(); return <div className="mq" aria-hidden="true"><div className="mt">{[...D, ...D].map((d, n) => <span key={n}>{d[2 + i]}<i /></span>)}</div></div> }
const Stats = () => { const t = useT(); return <section className="sp"><div className="w stats">{[[6, 'st1'], [8, 'st2'], [2, 'st3']].map(([n, k]) => <div key={k}><b><Count to={n as number} /></b><span>{t(k as string)}</span></div>)}</div></section> }

function Hero() { const { i } = useL(); const t = useT()
  const mv = (e: React.MouseEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', String((e.clientX - r.left) / r.width - 0.5)); e.currentTarget.style.setProperty('--my', String((e.clientY - r.top) / r.height - 0.5)) }
  const words = (t('h1a') + ' ').split(' ').filter(Boolean)
  return <header className="hero" onMouseMove={mv}><div className="w hg"><div>
  <span className="tag">{t('tag')}</span>
  <h1>{words.map((w, n) => <span key={n}><span className="wd" style={{ ['--w' as string]: n }}>{w}</span>{' '}</span>)}<br /><span className="wd" style={{ ['--w' as string]: words.length }}><mark>{t('h1b')}</mark></span></h1>
  <p>{t('hero_p')}</p>
  <div className="cta"><Link className="btn" to="/programs">{t('explore')} <Icon n="arrow" cls="arr" /></Link><Link className="btn o" to="/register">{t('join')}</Link></div></div>
  <div className="art" aria-hidden="true"><svg className="scene" viewBox="0 0 520 560"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0830" /><stop offset=".62" stopColor="#3b22b8" /><stop offset="1" stopColor="#ff3d9a" /></linearGradient></defs>
    <rect width="520" height="560" fill="url(#sk)" />
    <g className="stars">{[[60, 50], [140, 110], [260, 40], [380, 90], [460, 50], [90, 180], [330, 140]].map(([x, y], n) => <circle key={n} cx={x} cy={y} r="1.9" fill="#fff" style={{ animationDelay: n * 0.45 + 's' }} />)}</g>
    <g className="ly1"><circle className="sun" cx="370" cy="255" r="56" fill="#ffb020" /></g>
    <g className="cl"><ellipse cx="110" cy="150" rx="48" ry="12" fill="#fff" opacity=".22" /><ellipse cx="150" cy="140" rx="32" ry="10" fill="#fff" opacity=".22" /></g>
    <g className="ly2"><path d="M-30 470 110 280 200 370 290 250 380 350 450 300 560 470V590H-30z" fill="#2a1a8f" /></g>
    <g className="ly3"><path d="M-30 570 150 255 250 400 330 325 420 445 560 385V590H-30z" fill="#6d4cff" /><path d="M150 255l-38 62 38-16 34 24z" fill="#fff" opacity=".92" /></g>
    <path className="trail" d="M70 545C140 505 110 455 190 415S250 345 150 262" />
    <g className="ly4"><path d="M-30 590 60 480 170 590z" fill="#0b0830" /><path d="M200 590 330 480 560 590z" fill="#22d3ee" /></g>
    <path d="M150 262V215" stroke="#fff" strokeWidth="3" /><path className="flag" d="M150 215l36 11-36 11z" fill="#ffb020" />
    <circle r="6" fill="#fff"><animateMotion dur="7s" repeatCount="indefinite" path="M70 545C140 505 110 455 190 415S250 345 150 262" /></circle></svg>
    <span className="chip c1"><Icon n="globe" />{D[1][2 + i]}</span><span className="chip c2"><Icon n="code" />{D[2][2 + i]}</span><span className="chip c3"><Icon n="pen" />{D[3][2 + i]}</span></div></div></header> }

const Home = () => <><Hero /><Marq /><Stats /><Depts /><Progs /><How /><Why /><CTAs /><Faq /><Final /></>

const sel = (en: string, ar: string, o: string[], n: string, req = false): Field => ({ n, l: [en, ar], o, req })
const REG: Field[] = [
  { n: 'name', l: ['Full Name', 'الاسم الكامل'], req: true }, { n: 'email', l: ['Email', 'البريد الإلكتروني'], t: 'email', req: true },
  { n: 'phone', l: ['Phone', 'الهاتف'], t: 'tel', req: true }, { n: 'wa', l: ['WhatsApp', 'واتساب'], t: 'tel' },
  { n: 'country', l: ['Country', 'الدولة'], req: true }, { n: 'age', l: ['Age', 'العمر'], t: 'number' },
  sel('I am a', 'أنا', ['Student', 'Parent / Guardian'], 'role', true), { n: 'stage', l: ['Educational Stage', 'المرحلة الدراسية'] },
  sel('Department', 'القسم', D.map(d => d[2]), 'dep', true), sel('Program Type', 'نوع البرنامج', P.map(p => p[1]), 'ptype'),
  { n: 'course', l: ['Course / Subject', 'الدورة / المادة'] }, sel('Learning Method', 'طريقة التعلّم', ['Online live', 'Recorded', 'Either'], 'method'),
  { n: 'sched', l: ['Preferred Schedule', 'الموعد المفضل'], full: true }, { n: 'notes', l: ['Notes', 'ملاحظات'], t: 'area', full: true }]
const INS: Field[] = [
  { n: 'name', l: ['Full Name', 'الاسم الكامل'], req: true }, { n: 'email', l: ['Email', 'البريد الإلكتروني'], t: 'email', req: true },
  { n: 'phone', l: ['Phone', 'الهاتف'], t: 'tel', req: true }, { n: 'wa', l: ['WhatsApp', 'واتساب'], t: 'tel' },
  { n: 'country', l: ['Country', 'الدولة'], req: true }, { n: 'spec', l: ['Specialization', 'التخصص'], req: true },
  { n: 'skills', l: ['Subjects / Skills', 'المواد / المهارات'] }, { n: 'exp', l: ['Teaching Experience', 'الخبرة التدريسية'] },
  { n: 'langs', l: ['Languages', 'اللغات'] }, { n: 'edu', l: ['Education & Qualifications', 'التعليم والمؤهلات'] },
  { n: 'url', l: ['Portfolio / LinkedIn URL', 'رابط الأعمال / لينكدإن'], t: 'url' }, sel('Preferred Format', 'النمط المفضل', P.map(p => p[1]), 'fmt'),
  { n: 'avail', l: ['Availability', 'التوفر'], full: true }, { n: 'notes', l: ['Additional Information', 'معلومات إضافية'], t: 'area', full: true }]
const CON: Field[] = [
  { n: 'name', l: ['Name', 'الاسم'], req: true }, { n: 'email', l: ['Email', 'البريد'], t: 'email', req: true },
  { n: 'subject', l: ['Subject', 'الموضوع'], full: true, req: true }, { n: 'msg', l: ['Message', 'الرسالة'], t: 'area', full: true, req: true }]

const About = () => { const { i } = useL(); const t = useT(); return <><Head k="about_t" /><Sec><div className="two">
  <div className="card"><h3>{t('vis')}</h3><p>{t('vis_p')}</p></div><div className="card" style={{ ['--k' as string]: '#FF8277' }}><h3>{t('mis')}</h3><p>{t('mis_p')}</p></div></div>
  <h2 style={{ marginTop: 40 }}>{t('val')}</h2><div className="grid">{t('vals').split('|').map(v => <div className="card" key={v} style={{ ['--k' as string]: '#12A5B8' }}><h3>{v}</h3></div>)}</div></Sec><Final /></> }
const Instructor = () => { const t = useT(); return <><Head k="inst_t" /><Sec><p className="sub">{t('ins_p')}</p><div className="two">
  <div className="card"><h3>{t('ben_t')}</h3><ul className="chk">{t('ben').split('|').map(b => <li key={b}>{b}</li>)}</ul></div>
  <div className="card" style={{ ['--k' as string]: '#FF8277' }}><h3>{t('req_t')}</h3><ul className="chk">{t('reqs').split('|').map(b => <li key={b}>{b}</li>)}</ul></div></div></Sec>
  <Sec alt><p className="sub">{t('reg_s')}</p><Form kind="instructor" fields={INS} /></Sec></> }
const Register = () => { const t = useT(); return <><Head k="reg_t" /><Sec alt><p className="sub">{t('reg_s')}</p><Form kind="student" fields={REG} /></Sec></> }
const Contact = () => { const t = useT(); return <><Head k="cont_t" /><Sec><div className="row" style={{ marginBottom: 20 }}><span className="tag">{t('wa')}</span><span className="tag">{t('em')}</span></div><Form kind="contact" fields={CON} /></Sec><Faq /></> }

function Footer() { const { i } = useL(); const t = useT(); return <footer><div className="w">
  <div><Brand foot /></div>
  <div><h4>{t('dep_t')}</h4>{D.map(d => <Link key={d[2]} to="/departments">{d[2 + i]}</Link>)}</div>
  <div><h4>{t('n_prog')}</h4>{P.map(p => <Link key={p[1]} to="/programs">{p[1 + i]}</Link>)}</div>
  <div><h4>{t('n_contact')}</h4><a href="tel:+201042930050">{i === 0 ? 'Phone' : 'الهاتف'}: +20 10 42930050</a><a href="https://wa.me/201065803534" target="_blank" rel="noopener noreferrer">WhatsApp: +20 10 65803534</a><a href="mailto:summit44academy@gmail.com">{i === 0 ? 'Email' : 'البريد'}: summit44academy@gmail.com</a><a href="https://www.facebook.com/profile.php?id=61596688270110" target="_blank" rel="noopener noreferrer">Facebook</a><Link to="/contact">Instagram · YouTube</Link></div>
  </div><div className="copy">© 2026 SUMMIT · {t('priv')} · {t('terms')}</div></footer> }

export default function App() {
  useFx()
  return <><Loader /><Particles /><Cursor /><Nav /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/departments" element={<><Head k="dep_t" /><Depts /><Final /></>} />
    <Route path="/programs" element={<><Head k="prog_t" /><Progs /><Final /></>} />
    <Route path="/about" element={<About />} /><Route path="/instructor" element={<Instructor />} />
    <Route path="/register" element={<Register />} /><Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Home />} />
  </Routes><Footer /></>
}
