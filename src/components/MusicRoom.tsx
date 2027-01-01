import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import SectionTitle from './SectionTitle'
export default function MusicRoom(){const [show,setShow]=useState(false)
 return <section id="music" className="content-section music-section"><SectionTitle index="07" eyebrow="LISTENING ROOM" title="XXXTENTACION." note="一個留給音樂的暗色角落。播放由妳決定，不會自動開始。"/>
 <div className="music-console"><div className="album-side"><motion.div className="vinyl" animate={show?{rotate:360}:{rotate:0}} transition={show?{duration:7,repeat:Infinity,ease:'linear'}:{duration:.4}}><div className="vinyl-label">?</div></motion.div><div className="album-caption">MOOD / AFTER HOURS</div></div><div className="track-side"><span className="micro">NOW IN THE ROOM</span><h3>MOONLIGHT</h3><p className="artist">XXXTENTACION</p><div className="track-rule"/><div className="track-state"><span className={show?'playing-dot':''}/> {show?'OFFICIAL SPOTIFY PLAYER READY':'READY WHEN YOU ARE'}</div><button className="red-button" onClick={()=>setShow(v=>!v)}>{show?'收起播放器':'開啟 Spotify 播放器'}　↗</button><p className="embed-note">使用 Spotify 官方嵌入播放器。播放、暫停與進度由播放器本身控制；不會自動播放。</p><a className="external-link" href="https://open.spotify.com/track/0JP9xo3adEtGSdUEISiszL" target="_blank" rel="noreferrer">OPEN ON SPOTIFY <ExternalLink size={13}/></a></div></div>
 {show&&<motion.div className="spotify-embed" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><iframe title="XXXTENTACION - Moonlight on Spotify" src="https://open.spotify.com/embed/track/0JP9xo3adEtGSdUEISiszL?utm_source=generator" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"/></motion.div>}
 </section>
}