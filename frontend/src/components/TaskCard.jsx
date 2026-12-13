import { STATUSES, formatDate } from '../constants.js';

export default function TaskCard({ task, actions }) {
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
  const overdue = task.status !== 'Completed' && task.dueDate && task.dueDate.slice(0, 10) < today;

  return (
    <article className={`card ${task.priority.toLowerCase()}`}>
      <span className="badge">{task.priority} priority</span>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <small className={overdue ? 'overdue' : ''}>
        {overdue ? 'Overdue: ' : 'Due: '}{formatDate(task.dueDate)}
      </small>
      <select aria-label="Move task" value={task.status} onChange={(e) => actions.move(task, e.target.value)}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="row">
        <button onClick={() => actions.view(task)}>View</button>
        <button onClick={() => actions.edit(task)}>Edit</button>
        <button className="danger" onClick={() => actions.remove(task)}>Delete</button>
      </div>
    </article>
  );
}
