export default function StepList({ eyebrow, title, items }) {
  return (
    <aside className="side-panel">
      <p className="side-panel__eyebrow">{eyebrow}</p>
      <h2 className="side-panel__title">{title}</h2>
      <ol className="steps">
        {items.map((item) => (
          <li key={item.code} className="steps__item">
            <span className="steps__code">{item.code}</span>
            <div>
              <p className="steps__title">{item.title}</p>
              <p className="steps__desc">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  )
}
