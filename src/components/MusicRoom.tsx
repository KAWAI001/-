import { useState } from 'react'
import { ExternalLink, Disc3, ArrowUpRight } from 'lucide-react'

const tracks = [
  { title: 'Moonlight', album: '?', id: '0JP9xo3adEtGSdUEISiszL' },
  { title: 'SAD!', album: '?', id: '3ee8Jmje8o58CHK66QrVC2' },
  { title: 'Jocelyn Flores', album: '17', id: '7m9OqQk4RVRkw9JJdeAw96' },
  { title: 'changes', album: '?', id: '7AFASza1mXqntmGtbxXprO' },
  { title: 'Everybody Dies In Their Nightmares', album: '17', id: '3GVkPk8mqxz0itaAriG1L7' },
  { title: 'Hope', album: '?', id: '2ZRo7axmMPeSVUvDbGkJah' },
  { title: 'Revenge', album: '17', id: '5TXDeTFVRVY7Cvt0Dw4vWW' },
]

export default function MusicRoom() {
  const [selected, setSelected] = useState(0)
  const [showPlayer, setShowPlayer] = useState(false)
  const track = tracks[selected]

  return (
    <section id="music" className="content-section music-section x-music-section">
      <div className="music-heading">
        <span className="section-eyebrow">這個小世界的聲音</span>
        <h2>XXXTENTACION</h2>
        <p>音樂、情緒，以及那些值得反覆聽的瞬間。</p>
        <div className="music-heading-mark"><span>?</span><small>ARTIST / SOUND / MEMORY</small></div>
      </div>
      <div className="music-layout">
        <div className="music-artist-visual">
          <div className="music-artist-topline"><span>OFFICIAL SPOTIFY ARTIST</span><span>01 — X</span></div>
          <div className="music-artist-frame">
            <iframe
              title="XXXTENTACION Spotify 官方藝人頁面"
              src="https://open.spotify.com/embed/artist/15UsOTVnJzReFVN1VCnxy4?utm_source=generator&theme=0"
              width="100%"
              height="352"
              allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
          <div className="music-artist-caption">
            <span>JAHSEH ONFROY</span>
            <span>XXXTENTACION</span>
          </div>
          <div className="music-film-note">聲音留在這裡。</div>
        </div>

        <div className="music-player-area">
          <div className="music-player-intro">
            <span className="music-small-label">選一首現在想聽的</span>
            <h3>{track.title}</h3>
            <p>{track.album}　/　XXXTENTACION</p>
          </div>
          <div className="music-wave" aria-hidden="true">
            {Array.from({ length: 31 }, (_, index) => <i key={index} />)}
          </div>
          <div className="music-track-grid" aria-label="選擇歌曲">
            {tracks.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={selected === index ? 'music-track active' : 'music-track'}
                onClick={() => setSelected(index)}
                aria-pressed={selected === index}
              >
                <span className="music-track-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="music-track-title">{item.title}</span>
                <span className="music-track-album">{item.album}</span>
              </button>
            ))}
          </div>
          <button className="music-toggle" onClick={() => setShowPlayer(value => !value)} aria-expanded={showPlayer}>
            {showPlayer ? '收起 Spotify 播放器' : '開啟 Spotify 播放器'}
            <span>{showPlayer ? '−' : '+'}</span>
          </button>
          {showPlayer && (
            <div className="spotify-embed">
              <iframe
                key={track.id}
                title={'XXXTENTACION - ' + track.title + ' Spotify 播放器'}
                src={'https://open.spotify.com/embed/track/' + track.id + '?utm_source=generator&theme=0'}
                width="100%"
                height="152"
                allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          )}
          <a className="external-link" href={'https://open.spotify.com/track/' + track.id} target="_blank" rel="noreferrer">
            在 Spotify 開啟這首歌 <ExternalLink size={14} />
          </a>
          <span className="music-note">播放、暫停、音量與進度由 Spotify 官方播放器控制。選歌不會自動播放。</span>
        </div>
      </div>
      <div className="music-footer-line"><span>NO AUTOPLAY</span><span>OFFICIAL SPOTIFY EMBEDS</span><span><Disc3 size={13} /> LISTEN WITH CARE</span></div>
    </section>
  )
}
