import { STATUSES, PRIORITIES } from '../constants.js';

export default function Toolbar({ filters, onChange, onClear }) {
  const bind = (name) => ({ value: filters[name], onChange: (e) => onChange({ [name]: e.target.value }) });
  return (
    <section className="toolbar">
      <input type="search" placeholder="Search by title" aria-label="Search by title" {...bind('search')} />
      <select aria-label="Filter by status" {...bind('status')}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select aria-label="Filter by priority" {...bind('priority')}>
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
      </select>
      <select aria-label="Sort tasks" {...bind('sort')}>
        <option value="newest">Created: newest first</option>
        <option value="oldest">Created: oldest first</option>
        <option value="dueAsc">Due date: earliest first</option>
        <option value="dueDesc">Due date: latest first</option>
      </select>
      <button onClick={onClear}>Clear filters</button>
    </section>
  );
}
