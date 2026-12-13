import { useState } from 'react';
import { STATUSES, PRIORITIES } from '../constants.js';
import Modal from './Modal.jsx';

export default function TaskForm({ task, onSave, onClose }) {
  const [form, setForm] = useState({
    title: task.title || '',
    description: task.description || '',
    priority: task.priority || 'Medium',
    status: task.status || 'To Do',
    dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const bind = (name) => ({ value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError('Enter a title.');
    setSaving(true);
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={task._id ? 'Edit task' : 'Add task'} onClose={onClose}>
      <form onSubmit={submit}>
        <label>Title<input maxLength="100" autoFocus {...bind('title')} /></label>
        <label>Description<textarea rows="4" maxLength="1000" {...bind('description')} /></label>
        <label>Priority<select {...bind('priority')}>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select></label>
        <label>Status<select {...bind('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label>Due date<input type="date" {...bind('dueDate')} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save task'}</button>
      </form>
    </Modal>
  );
}
