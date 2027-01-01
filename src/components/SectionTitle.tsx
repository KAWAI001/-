type Props = { eyebrow?: string; title: string; note?: string }
export default function SectionTitle({ eyebrow, title, note }: Props) {
  return <div className="section-title">
    {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>
}
