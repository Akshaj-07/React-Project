export default function ChipList({ items, type = "neutral", emptyText }) {
  if (!items.length) return <p className="empty-skills">{emptyText}</p>;
  return (
    <div className="skill-chips">
      {items.map(item => <span key={item} className={`skill-chip ${type}`}>{item}</span>)}
    </div>
  );
}
