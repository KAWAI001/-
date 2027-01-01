import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { agents } from '../data'

type Stage = 'down' | 'choice' | 'result'
type Outcome = { speaker: string; line: string; note: string }

const events = ['對面突然全轉 B，地圖安靜得不太對勁。', '隊友買了狙擊槍，卻說要跟著 JETT 衝第一個。', 'JETT 說她看見人了，但小地圖上什麼都沒有。']
const outcomes: Record<string, Outcome[]> = {
  map: [
    { speaker: 'SAGE', line: '「先看小地圖。這次有聽進去，很好。」', note: '兩個人平安撤回隊伍。這局終於有在動腦。' },
    { speaker: 'JETT', line: '「好啦好啦，我看。我真的有看！」', note: 'JETT 成功活過這一回合，SAGE 暫時不用加班。' },
  ],
  rush: [
    { speaker: 'SAGE', line: '「妳剛剛答應我什麼？」', note: 'JETT 復活後三秒再次倒地。承諾有效期限：三秒。' },
    { speaker: 'JETT', line: '「我只是想確認敵人還在不在……」', note: '確認成功。敵人還在，JETT 不在了。' },
  ],
  chamber: [
    { speaker: 'CHAMBER', line: '「我已經替妳準備好退路。希望妳這次真的會用。」', note: 'CHAMBER 架好位置，兩人漂亮撤退。這次算他 carry。' },
    { speaker: 'CHAMBER', line: '「我付錢是為了裝備，不是為了替妳收屍……算了，走吧。」', note: 'CHAMBER 嘴上嫌棄，還是把隊友帶了回來。' },
  ],
}

export default function DuoRoom() {
  const sage = agents.find(agent => agent.name === 'SAGE')!
  const jett = agents.find(agent => agent.name === 'JETT')!
  const [stage, setStage] = useState<Stage>('down')
  const [round, setRound] = useState(1)
  const [revives, setRevives] = useState(0)
  const [event, setEvent] = useState(events[0])
  const [outcome, setOutcome] = useState<Outcome>({ speaker: 'JETT', line: '「我倒了……但這次真的不是故意的。」', note: '等待 SAGE 做決定。' })

  const revive = () => {
    setRevives(value => value + 1)
    setStage('choice')
    setOutcome({ speaker: 'SAGE', line: '「又要救妳了？先答應我，這次聽指揮。」', note: '復活成功。現在輪到 JETT 選擇下一步。' })
  }

  const choose = (action: keyof typeof outcomes) => {
    const options = outcomes[action]
    const picked = options[Math.floor(Math.random() * options.length)]
    setOutcome(picked)
    setStage('result')
  }

  const nextRound = () => {
    setRound(value => value + 1)
    setEvent(events[Math.floor(Math.random() * events.length)])
    setOutcome({ speaker: 'JETT', line: '「我倒了……這次真的只是意外。」', note: '新的一回合開始。SAGE，妳還有大招嗎？' })
    setStage('down')
  }

  return (
    <section id="duo" className="content-section duo-section">
      <div className="duo-heading">
        <div><span className="section-eyebrow">妳的 SAGE ／ 我的 JETT</span><h2>這局，還有救。</h2></div>
        <p>一個負責復活，一個負責測試復活的冷卻時間。</p>
      </div>
      <div className="duo-stage">
        <div className="duo-portraits">
          <div className="duo-portrait duo-sage">
            <img src={sage.image} alt="SAGE 特務立繪" loading="lazy" decoding="async" />
            <span>SAGE</span><small>「我在。」</small>
          </div>
          <div className="duo-cross">＋</div>
          <div className="duo-portrait duo-jett">
            <img src={jett.image} alt="JETT 特務立繪" loading="lazy" decoding="async" />
            <span>JETT</span><small>{stage === 'down' ? '目前：倒地中' : stage === 'choice' ? '目前：剛復活' : '目前：結果已出爐'}</small>
          </div>
          <span className="duo-scene-caption">ROUND {String(round).padStart(2, '0')}　·　{revives} 次復活</span>
        </div>
        <div className="duo-play">
          <div className="duo-event"><span>本局突發狀況</span><p>{event}</p></div>
          <AnimatePresence mode="wait">
            <motion.div key={stage + outcome.line} className="duo-dialogue" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} aria-live="polite">
              <span className="duo-speaker">{outcome.speaker}</span>
              <p>{outcome.line}</p>
              {stage === 'result' && <small>{outcome.note}</small>}
            </motion.div>
          </AnimatePresence>
          {stage === 'down' && <button className="duo-primary" onClick={revive}>SAGE，使用復活 <ArrowRight size={16} /></button>}
          {stage === 'choice' && (
            <div className="duo-choices">
              <span>JETT，這次妳要怎麼做？</span>
              <button onClick={() => choose('map')}>先看小地圖 <ArrowRight size={14} /></button>
              <button onClick={() => choose('rush')}>直接衝出去 <ArrowRight size={14} /></button>
              <button onClick={() => choose('chamber')}>叫 CHAMBER 架槍 <ArrowRight size={14} /></button>
            </div>
          )}
          {stage === 'result' && <div className="duo-result-actions"><span>{outcome.note}</span><button onClick={nextRound}>再開一局 <RotateCcw size={14} /></button></div>}
          <div className="duo-footnote">同人情境小遊戲 · 非官方劇情</div>
        </div>
      </div>
    </section>
  )
}
