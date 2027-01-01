type Props = { index: string; eyebrow?: string; title: string; note?: string }
export default function SectionTitle({index,eyebrow,title,note}:Props) {
  return <div className="section-title"><span className="section-index">{index} / {eyebrow ?? 'ARCHIVE'}</span><h2>{title}</h2>{note && <p>{note}</p>}</div>
}