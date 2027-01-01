import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { agents } from '../data'

type Stage = 'down' | 'choice' | 'result'
type Outcome = { speaker: string; line: string; note: string }

const events = ['隊友說好要幫忙，卻突然消失在語音裡。', 'JETT 說她記得集合時間，但又晚到了。', 'CHAMBER 已經把本場 MVP 寫在自己的名牌上。']
const outcomes: Record<string, Outcome[]> = {
  map: [
    { speaker: 'SAGE', line: '「先跟我說聲抱歉。這次有聽進去，很好。」', note: 'SAGE 暫時消氣。隊伍氣氛恢復正常。' },
    { speaker: 'JETT', line: '「好啦，我道歉。我真的有在反省！」', note: 'JETT 成功取得原諒，SAGE 暫時不用加班。' },
  ],
  rush: [
    { speaker: 'SAGE', line: '「妳剛剛才答應我什麼？」', note: 'JETT 才剛保證完，下一秒就忘記自己說過什麼。承諾有效期限：三秒。' },
    { speaker: 'JETT', line: '「我只是想去拿個東西，真的只有一下……」', note: '確認成功。東西沒拿到，JETT 也迷路了。' },
  ],
  chamber: [
    { speaker: 'CHAMBER', line: '「我已經替妳想好說詞。希望妳這次真的會照著講。」', note: 'CHAMBER 幫忙打圓場，兩人和平收場。這次算他 carry。' },
    { speaker: 'CHAMBER', line: '「我準備的是一場完美的談話，不是這種場面……算了，交給我。」', note: 'CHAMBER 嘴上嫌棄，還是替隊友解了圍。' },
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
              <button onClick={() => choose('map')}>先跟 SAGE 道歉 <ArrowRight size={14} /></button>
              <button onClick={() => choose('rush')}>保證不再亂跑 <ArrowRight size={14} /></button>
              <button onClick={() => choose('chamber')}>請 CHAMBER 幫忙打圓場 <ArrowRight size={14} /></button>
            </div>
          )}
          {stage === 'result' && <div className="duo-result-actions"><button onClick={nextRound}>再開一局 <RotateCcw size={14} /></button></div>}
          <div className="duo-footnote">同人情境小遊戲 · 非官方劇情</div>
        </div>
      </div>
    </section>
  )
}
