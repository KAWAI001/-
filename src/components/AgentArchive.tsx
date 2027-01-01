import { useState, type CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { agents } from '../data'
import SectionTitle from './SectionTitle'
import { X } from 'lucide-react'
export default function AgentArchive() {
 const [selected,setSelected]=useState(0)
 const agent=agents[selected]
 return <section id="agents" className="content-section agent-section"><SectionTitle index="03" eyebrow="PROTOCOL DATABASE" title="THE AGENTS." note="五份特務檔案。點選人物，讀取個人紀錄。"/>
  <div className="agent-layout"><div className="agent-list">{agents.map((a,i)=><button key={a.name} className={selected===i?'agent-tab active':'agent-tab'} onClick={()=>setSelected(i)}><span>0{i+1}</span><b>{a.name}</b><small>{a.role}</small><span className="tab-arrow">↗</span></button>)}</div>
  <AnimatePresence mode="wait"><motion.article key={agent.name} className="agent-detail" initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}} transition={{duration:.28}}>
   <div className="agent-art" style={{'--agent-accent':agent.accent} as CSSProperties}><div className="art-grid"/><span className="art-code">{agent.dossier}</span><img src={agent.image} alt={agent.name} onError={e=>{e.currentTarget.style.display='none'}}/><span className="art-name">{agent.name}</span></div>
   <div className="agent-copy"><span className="micro">{agent.role}　/　{agent.origin}</span><h3>{agent.name}</h3><p className="agent-quote">{agent.quote}</p><h4>PERSONALITY</h4><p>{agent.personality}</p><h4>BACKGROUND FILE</h4><p>{agent.story}</p><div className="file-stamp">VALORANT PROTOCOL<br/>PERSONNEL RECORD / VERIFIED</div></div>
  </motion.article></AnimatePresence></div>
 </section>
}