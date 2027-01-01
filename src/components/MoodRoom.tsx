import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { comfort } from '../data'
const moods=Object.keys(comfort)
export default function MoodRoom(){const [mood,setMood]=useState(''),[message,setMessage]=useState('選一個最接近現在的狀態。不用輸入任何文字。')
 const choose=(m:string)=>{setMood(m);const a=comfort[m];setMessage(a[Math.floor(Math.random()*a.length)])}
 return <section id="mood" className="content-section mood-section"><SectionTitle index="06" eyebrow="A QUIET PLACE" title="HOW ARE YOU TODAY?" note="這裡不會記錄妳的選擇，也不會把心情送到任何地方。"/>
 <div className="mood-room"><div className="mood-options">{moods.map(m=><button key={m} className={mood===m?'selected':''} onClick={()=>choose(m)}>{m}<span>{mood===m?'●':'↗'}</span></button>)}</div><AnimatePresence mode="wait"><motion.div key={message} className="mood-message" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}}><span className="micro">A NOTE FOR THIS MOMENT</span><p>{message}</p></motion.div></AnimatePresence></div></section>
}