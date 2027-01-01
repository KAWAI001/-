import { useState } from 'react'
import { ExternalLink } from 'lucide-react'

export default function MusicRoom() {
  const [showPlayer, setShowPlayer] = useState(false)

  return (
    <section id="music" className="content-section music-section">
      <div className="music-heading">
        <span className="section-eyebrow">留一首歌給現在</span>
        <h2>Moonlight</h2>
        <p>XXXTENTACION</p>
      </div>
      <div className="music-layout">
        <div className="record-scene" aria-hidden="true">
          <div className="record"><div className="record-label"><span>?</span></div></div>
          <span className="record-caption">SIDE A　·　MOONLIGHT</span>
        </div>
        <div className="music-player-area">
          <p>有些歌不用特別解釋。想聽的時候，就在這裡打開。</p>
          <button className="music-toggle" onClick={() => setShowPlayer(value => !value)} aria-expanded={showPlayer}>
            {showPlayer ? '收起播放器' : '開啟 Spotify 播放器'} <span>{showPlayer ? '−' : '+'}</span>
          </button>
          {showPlayer && (
            <div className="spotify-embed">
              <iframe title="XXXTENTACION - Moonlight Spotify 播放器" src="https://open.spotify.com/embed/track/0JP9xo3adEtGSdUEISiszL?utm_source=generator" width="100%" height="152" allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            </div>
          )}
          <a className="external-link" href="https://open.spotify.com/track/0JP9xo3adEtGSdUEISiszL" target="_blank" rel="noreferrer">在 Spotify 開啟 <ExternalLink size={14} /></a>
          <span className="music-note">播放與音量由 Spotify 官方播放器控制，不會自動播放。</span>
        </div>
      </div>
    </section>
  )
}
