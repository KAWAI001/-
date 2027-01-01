import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MailOpen } from 'lucide-react'

export default function FinalLetter() {
  const [open, setOpen] = useState(false)
  return (
    <section id="letter" className="letter-section">
      <div className="letter-heading"><span className="section-eyebrow">最後，還有一件小事</span><h2>給妳的一封信。</h2></div>
      <div className={open ? 'letter-wrap letter-open' : 'letter-wrap'}>
        <div className="letter-paper">
          <span className="letter-to">TO. CHEN XIN DI</span>
          <h3>給新帝：</h3>
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div key="letter" className="letter-body" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <p>其實做這個網站沒有什麼特別的原因。</p>
                <p>只是希望妳在某些不太開心的日子裡，可以打開這裡，看到一些讓妳笑出來的東西。</p>
                <p>妳不用每天都開心，也不用一直假裝沒事。</p>
                <p>希望妳可以好好照顧自己。</p>
                <p>還有，妳真的很可愛。這件事請不要忘記。</p>
                <span className="letter-sign">— 給妳的一個小世界</span>
              </motion.div>
            ) : (
              <motion.div key="closed" className="letter-locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p>這封信還沒拆開。</p>
                <button onClick={() => setOpen(true)}><MailOpen size={16} /> 慢慢打開</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="letter-sticker">♡</span>
      </div>
    </section>
  )
}
