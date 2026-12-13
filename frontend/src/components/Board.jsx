import { STATUSES } from '../constants.js';
import TaskCard from './TaskCard.jsx';

export default function Board({ tasks, status, actions }) {
  const columns = status ? [status] : STATUSES;
  return (
    <section className="board">
      {columns.map((column) => {
        const list = tasks.filter((task) => task.status === column);
        return (
          <div key={column} className={`column col-${STATUSES.indexOf(column)}`}>
            <h2>{column} <span>{list.length}</span></h2>
            {list.length === 0 && <p className="empty">No tasks here.</p>}
            {list.map((task) => <TaskCard key={task._id} task={task} actions={actions} />)}
          </div>
        );
      })}
    </section>
  );
}
