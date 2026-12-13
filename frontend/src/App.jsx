import { useEffect, useState } from 'react';
import { api } from './api.js';
import Sidebar from './components/Sidebar.jsx';
import Stats from './components/Stats.jsx';
import Toolbar from './components/Toolbar.jsx';
import Board from './components/Board.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskDetails from './components/TaskDetails.jsx';

const START_FILTERS = { search: '', status: '', priority: '', sort: 'newest' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [filters, setFilters] = useState(START_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0); // change it to reload data
  const [editing, setEditing] = useState(null); // {} = new task, task = edit
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    let ignore = false; // stops an old, slow response replacing a newer one
    const timer = setTimeout(async () => {
      try {
        const [list, counts] = await Promise.all([api.list(filters), api.stats()]);
        if (ignore) return;
        setTasks(list);
        setStats(counts);
        setError('');
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 300);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [filters, version]);

  const changeFilter = (changes) => setFilters((old) => ({ ...old, ...changes }));
  const reload = () => setVersion((v) => v + 1);

  // Runs an API action, shows any error, then reloads
  async function run(action) {
    try {
      setError('');
      await action();
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveTask(data) {
    if (editing._id) await api.update(editing._id, data);
    else await api.create(data);
    setEditing(null);
    reload();
  }

  const actions = {
    view: async (task) => {
      try {
        setViewing(await api.get(task._id));
      } catch (err) {
        setError(err.message);
      }
    },
    edit: setEditing,
    move: (task, status) => run(() => api.update(task._id, { status })),
    remove: (task) => {
      if (window.confirm(`Delete "${task.title}"?`)) run(() => api.remove(task._id));
    },
  };

  return (
    <div className="layout">
      <Sidebar filters={filters} onSelect={(changes) => changeFilter({ status: '', priority: '', ...changes })} />
      <main>
        <header>
          <h1>Your task board</h1>
          <button className="primary" onClick={() => setEditing({})}>Add task</button>
        </header>
        <Stats stats={stats} />
        <Toolbar filters={filters} onChange={changeFilter} onClear={() => setFilters(START_FILTERS)} />
        {error && <p className="error" role="alert">{error} <button onClick={reload}>Retry</button></p>}
        {loading ? <p>Loading tasks…</p> : <Board tasks={tasks} status={filters.status} actions={actions} />}
      </main>
      {editing && <TaskForm task={editing} onSave={saveTask} onClose={() => setEditing(null)} />}
      {viewing && <TaskDetails task={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
