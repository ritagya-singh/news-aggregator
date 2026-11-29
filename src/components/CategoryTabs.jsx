export default function CategoryTabs({ tabs, active, onChange }) {
  return (
    <nav className="tabs">
      {tabs.map(([id, label]) => (
        <button key={id} className={id === active ? 'tab active' : 'tab'} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </nav>
  );
}
