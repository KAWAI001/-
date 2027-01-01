import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import AgentArchive from './components/AgentArchive'
import DuoRoom from './components/DuoRoom'
import MoodRoom from './components/MoodRoom'
import MusicRoom from './components/MusicRoom'
import FinalLetter from './components/FinalLetter'
import SectionTitle from './components/SectionTitle'
import { agents, praise } from './data'

const nav = [['特務', '#agents'], ['雙排現場', '#duo'], ['心情', '#mood'], ['音樂', '#music'], ['留給妳', '#letter']]

function Intro({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.65 } }}>
      <div className="intro-light" />
      <div className="intro-content">
        <p className="intro-overline">一個只留給妳的小地方</p>
        <p className="intro-sound">XXXTENTACION　/　MOONLIGHT</p>
        <h1>TO.<br /><span>陳欣蒂</span></h1>
        <p className="intro-sub">今天不必趕路。想逛多久，就逛多久。</p>
        <button className="enter-button" onClick={onEnter}>進來看看 <ArrowUpRight size={17} /></button>
        <p className="intro-foot">記得把一點溫柔，也留給自己。</p>
      </div>
      <span className="intro-side-note">MADE FOR THE LITTLE MOMENTS</span>
    </motion.div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="回到首頁">CX <span>／</span> 小世界</a>
      <nav className={open ? 'nav-open' : ''} aria-label="主要導覽">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(value => !value)} aria-label={open ? '關閉導覽' : '開啟導覽'} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function PraiseRoom() {
  const [index, setIndex] = useState(-1)
  const [seen, setSeen] = useState<number[]>([])
  const draw = () => {
    const available = praise.map((_, i) => i).filter(i => !seen.includes(i))
    const pool = available.length ? available : praise.map((_, i) => i)
    const next = pool[Math.floor(Math.random() * pool.length)]
    setIndex(next)
    setSeen(available.length ? [...seen, next] : [next])
  }

  return (
    <section id="cute" className="content-section praise-section">
      <SectionTitle eyebrow="想說的話" title="有些話，想多說幾次。" note="不是抽獎，也沒有標準答案。只是偶爾，值得有人提醒妳。" />
      <div className="praise-layout">
        <div className="praise-aside"><span>給今天的妳</span><span>♡</span></div>
        <div className="praise-note" aria-live="polite">
          <span className="praise-mark">“</span>
          <motion.p key={index} initial={{ opacity: 0, y: 12, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.32 }}>
            {index < 0 ? '有些可愛的話，值得慢慢拆開。' : praise[index]}
          </motion.p>
          <div className="praise-bottom">
            <span>{index < 0 ? '還沒拆開' : '第 ' + (index + 1) + ' 張小紙條'}</span>
            <button className="text-action" onClick={draw}>{index < 0 ? '拆開第一張' : '再看一張'} <ArrowUpRight size={15} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [easter, setEaster] = useState(false)
  const keyCount = useRef(0)
  const keyTimer = useRef<number | undefined>(undefined)
  const tapCount = useRef(0)
  const tapTimer = useRef<number | undefined>(undefined)
  const jett = agents.find(agent => agent.name === 'JETT')!

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return
      if (event.key === 'Escape') setEaster(false)
      if (event.key.toLowerCase() !== 'x') return
      keyCount.current += 1
      window.clearTimeout(keyTimer.current)
      keyTimer.current = window.setTimeout(() => { keyCount.current = 0 }, 950)
      if (keyCount.current >= 3) {
        setEaster(true)
        keyCount.current = 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(keyTimer.current)
    }
  }, [])

  const tapSecret = () => {
    tapCount.current += 1
    window.clearTimeout(tapTimer.current)
    tapTimer.current = window.setTimeout(() => { tapCount.current = 0 }, 850)
    if (tapCount.current >= 3) {
      setEaster(true)
      tapCount.current = 0
    }
  }

  return (
    <>
      <AnimatePresence>{!entered && <Intro onEnter={() => setEntered(true)} />}</AnimatePresence>
      <div id="top" className={entered ? 'site entered' : 'site'}>
        <Header />
        <main>
          <section className="hero-main">
            <div className="hero-copy">
              <span className="hero-kicker">一點 XXXTENTACION 的聲音，陪妳慢慢逛</span>
              <h1>慢慢逛，<br /><em>不用趕路。</em></h1>
              <p>有喜歡的角色、有想聽的歌，還有一些想讓妳知道的事。</p>
              <a href="#cute" className="scroll-cue">往下看看 <ArrowDown size={15} /></a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-halo" />
              <img src={jett.image} alt="" fetchPriority="high" />
              <span className="hero-art-name">JETT</span>
            </div>
            <div className="hero-bottom"><span>TO. 陳欣蒂　·　XXXTENTACION SOUNDTRACK</span><span>SCROLL TO EXPLORE ↓</span></div>
          </section>
          <div className="content-wrap">
            <PraiseRoom />
            <AgentArchive />
            <DuoRoom />
            <MoodRoom />
            <MusicRoom />
            <FinalLetter />
          </div>
        </main>
        <footer className="site-footer">
          <span>給陳欣蒂的一個小世界</span>
          <button className="footer-heart" onClick={tapSecret} aria-label="隱藏彩蛋">♡</button>
          <span>希望妳今天也有一點好心情。</span>
        </footer>
      </div>
      {entered && <a className="music-stamp" href="#music" aria-label="前往 XXXTENTACION 音樂區"><span className="music-stamp-disc">X</span><span><b>XXXTENTACION</b><small>前往音樂區</small></span></a>}
      <AnimatePresence>
        {easter && (
          <motion.div className="easter-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEaster(false)} role="presentation">
            <motion.div className="easter-reveal" initial={{ opacity: 0, y: 28, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }} role="dialog" aria-modal="true" aria-labelledby="secret-title" onClick={event => event.stopPropagation()}>
              <span className="secret-star">✳</span>
              <button className="secret-close" onClick={() => setEaster(false)} aria-label="關閉彩蛋">關閉 ×</button>
              <p>偷偷藏起來的一句話</p>
              <h2 id="secret-title">妳有被好好放在心上。</h2>
              <span>今天、明天，還有普通的每一天。</span>
              <a className="secret-music-link" href="#music" onClick={() => setEaster(false)}>去音樂區聽一首歌 <ArrowUpRight size={14} /></a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {scrolled && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>回到最上面 ↑</button>}
    </>
  )
}
