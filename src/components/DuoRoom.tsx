import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw, Shield, Wind, Crosshair } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { duoLines } from '../data'
const dialogue:Record<string,string[]>={SAGE:['「先站好，這次不要急著衝。」','「我會照看隊伍，妳也要照看自己。」','「復活不是讓妳立刻再去送一次。」'],JETT:['「放心啦，我這次有看小地圖！」','「等我繞後，應該……吧？」','「咻——欸？我怎麼又倒了？」'],CHAMBER:['「漂亮的計畫，值得更漂亮的執行。」','「我帶了裝備，妳帶了好運嗎？」','「這波我先觀察，真的。」']}
export default function DuoRoom(){
 const [result,setResult]=useState('等待 SAGE 的大招指令。'),[count,setCount]=useState(0),[quote,setQuote]=useState(0),[character,setCharacter]=useState('SAGE'),[line,setLine]=useState('選一位特務，聽聽他／她會說什麼。')
 const revive=()=>{setCount(n=>n+1);setResult('SAGE 使用 RESURRECTION！　JETT 已經復活！ '+['「這次一定不會死了！」','「JETT 正在衝向敵人。」','「JETT 再次倒地。」','「SAGE：我真的盡力了。」','「CHAMBER：這就是你的計畫？」'][Math.floor(Math.random()*5)])}
 return <section id="duo" className="content-section duo-section"><SectionTitle index="05" eyebrow="PARTY / 02" title="OUR DUO STORY." note="一個負責復活，一個負責再次倒地。隊伍狀態：感情很好，戰績不一定。"/>
 <div className="duo-console"><div className="console-head"><span>VALORANT // PARTY STATUS</span><span className="online-dot">● ONLINE</span></div><div className="duo-members"><div className="duo-member sage"><Shield/><span className="micro">SENTINEL / SUPPORT</span><b>SAGE</b><small>負責復活隊友</small></div><div className="duo-vs">+</div><div className="duo-member jett"><Wind/><span className="micro">DUELIST / ENTRY</span><b>JETT</b><small>負責衝出去</small></div><div className="duo-vs">+</div><div className="duo-member chamber"><Crosshair/><span className="micro">SENTINEL / STYLE</span><b>CHAMBER</b><small>負責帥氣登場</small></div></div>
 <div className="revive-panel"><div><span className="micro">ULTIMATE ABILITY</span><h3>RESURRECTION</h3><p>{result}</p><small>REVIVE COUNT　/　{String(count).padStart(2,'0')}</small></div><button className="red-button" onClick={revive}><RefreshCw size={16}/> 使用復活</button></div>
 <div className="duo-interact"><div className="micro">VOICE LINE SELECTOR</div><div className="duo-character-buttons">{Object.keys(dialogue).map(name=><button key={name} className={character===name?'active':''} onClick={()=>{setCharacter(name);setLine(dialogue[name][0])}}>{name}</button>)}</div><p className="duo-line" aria-live="polite">{line}</p><button className="text-button" onClick={()=>setLine(dialogue[character][Math.floor(Math.random()*dialogue[character].length)])}>隨機對話 ↗</button></div>
 <div className="duo-bottom"><span>DUO QUOTE / {quote+1}</span><p>「{duoLines[quote]}」</p><button onClick={()=>setQuote(q=>(q+1)%duoLines.length)}>下一句　↻</button></div>
 </div></section>
}