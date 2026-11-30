export default function SectionHeading({ id, title, sub, note }) {
  return (
    <header className="section-head">
      <h2 id={id}>{title}</h2>
      {sub && <p className="lead">{sub}</p>}
      {note && <p className="muted small">{note}</p>}
    </header>
  )
}
