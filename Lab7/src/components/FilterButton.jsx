export default function FilterButton({ label, selected, onSelect, count }) {
  return (
    <button className="filter" type="button" aria-pressed={selected} onClick={onSelect}>
      {label} <span>{count}</span>
    </button>
  );
}
