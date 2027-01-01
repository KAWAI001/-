import { useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { agents } from '../data'
import SectionTitle from './SectionTitle'

export default function AgentArchive() {
  const [selected, setSelected] = useState(0)
  const [failedImage, setFailedImage] = useState<string | null>(null)
  const agent = agents[selected]

  return (
    <section id="agents" className="content-section agent-section">
      <SectionTitle eyebrow="VALORANT 特務" title="每個人都有自己的節奏。" note="選一位特務。看看她／他怎麼看待這個世界。" />
      <div className="agent-layout">
        <div className="agent-list" role="group" aria-label="選擇特務">
          {agents.map((item, index) => (
            <button key={item.name} type="button" className={selected === index ? 'agent-tab active' : 'agent-tab'} onClick={() => setSelected(index)} aria-pressed={selected === index}>
              <span className="agent-tab-name">{item.name}</span>
              <span className="agent-tab-role">{item.role}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.article key={agent.name} className="agent-detail" initial={{ opacity: 0, x: 30, clipPath: 'inset(0 0 0 8%)' }} animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0 0 0)' }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}>
            <div className="agent-art" style={{ '--agent-accent': agent.accent } as CSSProperties}>
              <div className="agent-art-light" />
              {failedImage === agent.name ? <div className="agent-art-fallback">{agent.name}</div> : <img key={agent.name} src={agent.image} alt={agent.name + ' 特務立繪'} loading="lazy" decoding="async" onError={() => setFailedImage(agent.name)} />}
              <span className="agent-art-caption">{agent.role}　/　{agent.origin}</span>
              <span className="agent-art-word">{agent.name}</span>
            </div>
            <div className="agent-copy">
              <span className="agent-copy-kicker">{agent.role} · {agent.origin}</span>
              <h3>{agent.name}</h3>
              <p className="agent-quote">{agent.quote}</p>
              <div className="agent-copy-block"><span>性格</span><p>{agent.personality}</p></div>
              <div className="agent-copy-block"><span>背景</span><p>{agent.story}</p></div>
              <span className="agent-copy-foot">VALORANT 特務資料 · 角色設定摘要</span>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
