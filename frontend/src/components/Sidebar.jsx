const LINKS = [
  { label: 'All tasks', status: '', priority: '' },
  { label: 'To Do', status: 'To Do', priority: '' },
  { label: 'In Progress', status: 'In Progress', priority: '' },
  { label: 'Completed', status: 'Completed', priority: '' },
  { label: 'High priority', status: '', priority: 'High' },
];

export default function Sidebar({ filters, onSelect }) {
  return (
    <aside>
      <div className="logo">TaskFlow</div>
      <nav>
        {LINKS.map(({ label, status, priority }) => (
          <button
            key={label}
            className={filters.status === status && filters.priority === priority ? 'active' : ''}
            onClick={() => onSelect({ status, priority })}
          >
            {label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
