import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from './SectionTitle'
const stories=[
 {tag:'CANON NOTES / 001',title:'TWO EARTHS',type:'OFFICIAL LORE',text:'VALORANT 的故事牽涉 Alpha 與 Omega 兩個地球。輻能成為兩個世界衝突的核心，也讓特務們必須面對「另一個自己」與立場的問題。',detail:'官方世界觀摘要：雙地球設定是遊戲敘事的重要支點。這份筆記是簡化介紹，不代表完整時間線。'},
 {tag:'CANON NOTES / 002',title:'THE FIRST LIGHT',type:'OFFICIAL LORE',text:'第一次光照事件改變了世界。輻能出現，部分人類成為 Radiants，科技、政治與日常生活都受到影響。',detail:'官方世界觀摘要：First Light 是 VALORANT 世界背景的重要事件。'},
 {tag:'IF FILE / 003',title:'AFTER THE MISSION',type:'FAN-MADE · IF UNIVERSE',text:'任務結束後，基地的燈只剩一半亮著。SAGE 把醫療箱收好，JETT 卻還在研究剛才那次失誤。',detail:'JETT：「我真的只差一點就能躲掉。」 SAGE：「妳說的『一點』，通常是整個牆角。」 JETT：「那下次妳要站在我旁邊提醒我。」 SAGE：「下次先看小地圖。」'},
 {tag:'RELATIONSHIP FILE / 004',title:'BETWEEN THE LINES',type:'FAN-MADE · RELATIONSHIP',text:'有些特務的關係，在官方對話之外，還留著很多可以想像的空白。這份檔案收錄的是粉絲向的平行世界片段。',detail:'這裡的對話屬於同人腦補，不代表官方 CP 或正史。未指定配對前，先用任務後的隊友情境作為小短篇。'}
]
export default function StoryRoom(){
 const [active,setActive]=useState(0),s=stories[active]
 return <section id="story" className="content-section story-section"><SectionTitle index="04" eyebrow="LORE & RELATIONSHIPS" title="STORY ARCHIVE." note="官方世界觀與粉絲創作分開收藏。選擇一份檔案開始閱讀。"/>
  <div className="story-shell"><div className="story-nav">{stories.map((x,i)=><button key={x.title} className={active===i?'story-tab active':'story-tab'} onClick={()=>setActive(i)}><span>{x.tag}</span><b>{x.title}</b><small>{x.type}</small></button>)}</div>
  <AnimatePresence mode="wait"><motion.article key={s.title} className="story-paper" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><div className="story-paper-top"><span>{s.tag}</span><span>ACCESS GRANTED</span></div><div className="story-class">{s.type}</div><h3>{s.title}</h3><p className="story-lead">{s.text}</p><div className="story-detail">{s.detail}</div><div className="story-sign">END OF EXCERPT　/　PROTOCOL ARCHIVE</div></motion.article></AnimatePresence></div>
 </section>
}