import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { comfort } from '../data'

const moods = Object.keys(comfort)

export default function MoodRoom() {
  const [mood, setMood] = useState('')
  const [messageIndex, setMessageIndex] = useState(0)
  const [message, setMessage] = useState('不用急著回答任何人。先照自己的速度來。')

  const choose = (nextMood: string) => {
    setMood(nextMood)
    setMessageIndex(0)
    setMessage(comfort[nextMood][0])
  }

  const anotherNote = () => {
    if (!mood) return
    const notes = comfort[mood]
    const next = (messageIndex + 1) % notes.length
    setMessageIndex(next)
    setMessage(notes[next])
  }

  return (
    <section id="mood" className="content-section mood-section">
      <div className="mood-heading">
        <span className="section-eyebrow">不用整理好心情才可以進來</span>
        <h2>今天過得<br /><em>怎麼樣？</em></h2>
        <p>選一個最接近現在的狀態。這個選擇只留在這個頁面，不會被送出或保存。</p>
      </div>
      <div className="mood-experience">
        <div className="mood-options" role="group" aria-label="選擇現在的心情">
          {moods.map((item, index) => (
            <button key={item} className={mood === item ? 'selected' : ''} onClick={() => choose(item)} aria-pressed={mood === item}>
              <span className="mood-number">0{index + 1}</span><span>{item}</span><span className="mood-indicator">{mood === item ? '●' : '＋'}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={message} className="mood-note" initial={{ opacity: 0, x: 16, rotate: 1 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.25 }} aria-live="polite">
            <span>給這一刻的妳</span>
            <p>{message}</p>
            {mood && <button onClick={anotherNote}>再給我一句 <ArrowRight size={15} /></button>}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
