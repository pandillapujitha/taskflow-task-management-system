export default function Stats({ stats }) {
  const items = [
    ['Total tasks', stats.total, 'total'],
    ['Pending', stats.pending, 'todo'],
    ['In progress', stats.inProgress, 'progress'],
    ['Completed', stats.completed, 'done'],
  ];
  return (
    <section className="stats">
      {items.map(([label, value, color]) => (
        <div key={label} className={`stat ${color}`}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
